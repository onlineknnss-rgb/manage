import { useEffect, useRef, useState } from 'react';

// যে অংশ এখনো React-এ লেখা হয়নি, সেটি পুরনো manage.html থেকে দেখায়
export default function Old({ tab }) {
  const frame = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) return;
    let tries = 0;
    const timer = setInterval(() => {
      const doc = frame.current?.contentDocument;
      const button = doc?.querySelector(`aside [onclick*="switchAdminTab('${tab}'"]`);
      const loggedIn = doc && !doc.getElementById('admin-dashboard-box')?.classList.contains('hidden');
      if (button && loggedIn) {
        button.click();
        button.closest('aside').style.display = 'none';
        clearInterval(timer);
      } else if (++tries > 50) clearInterval(timer);
    }, 200);
    return () => clearInterval(timer);
  }, [tab, ready]);

  return <iframe ref={frame} src="manage.html" title="পুরনো প্যানেল"
    onLoad={() => setReady(true)} style={{ width: '100%', height: '90vh', border: 0 }} />;
}
