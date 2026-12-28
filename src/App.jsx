import { useEffect, useState } from 'react';
import { NavLink, Routes, Route } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { useSite } from './useSite';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Notices from './pages/Notices';
import Old from './pages/Old';

const oldTabs = [
  ['teachers','শিক্ষক'],['employees','কর্মচারী'],['studentlist','শিক্ষার্থী তালিকা'],['studentadd','শিক্ষার্থী যোগ'],
  ['admission','ভর্তি'],['fee','ফি'],['admithist','অ্যাডমিট কার্ড ইতিহাস'],['rm','ফলাফল'],['gallery','গ্যালারি'],
  ['slider','স্লাইডার'],['popup','পপআপ'],['about','পরিচিতি'],['academics','একাডেমিক'],['menubar','মেনুবার'],['settings','সেটিংস'],
];

export default function App() {
  const [user, setUser] = useState(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined) return <p className="p-6">লোড হচ্ছে…</p>;
  return user ? <Panel /> : <Login />;
}

function Panel() {
  const { site, error } = useSite();
  if (error) return <p className="p-6">ডেটা আনা যায়নি: {error}</p>;
  if (!site) return <p className="p-6">তথ্য লোড হচ্ছে…</p>;
  const link = 'px-4 py-2 rounded-xl text-sm font-bold text-left';
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <aside className="lg:w-64 bg-brand-900 text-brand-100 p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
        <NavLink to="/" className={link}>ড্যাশবোর্ড</NavLink>
        <NavLink to="/notices" className={link}>নোটিশ</NavLink>
        {oldTabs.map(([id, name]) => <NavLink key={id} to={'/' + id} className={link}>{name}</NavLink>)}
        <button className={link} onClick={() => signOut(auth)}>লগআউট</button>
      </aside>
      <main className="flex-1 p-4">
        <Routes>
          <Route path="/" element={<Dashboard site={site} />} />
          <Route path="/notices" element={<Notices notices={site.notices || []} />} />
          {oldTabs.map(([id]) => <Route key={id} path={'/' + id} element={<Old tab={id} />} />)}
        </Routes>
      </main>
    </div>
  );
}
