import { useEffect, useState } from 'react';
import { ref, onValue, runTransaction, serverTimestamp } from 'firebase/database';
import { db } from './firebase';

export function useSite() {
  const [site, setSite] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => onValue(ref(db, 'site'),
    s => setSite(JSON.parse(s.val()?.json || '{}')),
    e => setError(e.message)), []);
  return { site, error };
}

// সার্ভারের সর্বশেষ ডেটার ওপর বদল করে, তাই অন্য অংশ মুছে যায় না
export function updateSite(change) {
  return runTransaction(ref(db, 'site'), cur => {
    if (!cur?.json) return cur;
    const data = JSON.parse(cur.json);
    change(data);
    delete data.adminAuth;
    const json = JSON.stringify(data);
    if (json.length > 9000000) return; // বাতিল
    return { ...cur, json, updatedAt: serverTimestamp() };
  });
}
