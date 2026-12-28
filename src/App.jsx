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

const styles = `
@font-face{font-family:Kalpurush;src:url(Kalpurush.ttf)}
#root{font-family:Kalpurush,sans-serif;background:#f4f7f6;min-height:100vh;color:#14332d}
.panel{display:flex;min-height:100vh}
.side{width:240px;flex:none;background:#0f3d34;padding:12px;display:flex;flex-direction:column;gap:6px}
.side h1{color:#fff;font-size:20px;font-weight:700;padding:8px}
.side a,.side button{color:#e6f4f0;padding:10px 12px;border-radius:10px;background:#ffffff14;font-size:15px;text-align:left}
.side a.active{background:#fff;color:#0f3d34;font-weight:700}
.content{flex:1;min-width:0;padding:14px}
.content input,.content select,.content textarea{background:#fff;border:1px solid #c9dcd6}
.content form button[disabled],.content form button:not([type=button]),#root>form button{background:#0f766e;color:#fff}
@media(max-width:800px){
.panel{display:block}
.side{width:auto;display:grid;grid-template-columns:repeat(3,1fr)}
.side h1{grid-column:1/-1}
.side a,.side button{text-align:center;font-size:14px;padding:9px 4px}
}
`;

export default function App() {
  const [user, setUser] = useState(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined) return <p className="p-6">লোড হচ্ছে…</p>;
  return <><style>{styles}</style>{user ? <Panel /> : <Login />}</>;
}

function Panel() {
  const { site, error } = useSite();
  if (error) return <p className="p-6">ডেটা আনা যায়নি: {error}</p>;
  if (!site) return <p className="p-6">তথ্য লোড হচ্ছে…</p>;
  return (
    <div className="panel">
      <aside className="side">
        <h1>এডমিন প্যানেল</h1>
        <NavLink to="/">ড্যাশবোর্ড</NavLink>
        <NavLink to="/notices">নোটিশ</NavLink>
        {oldTabs.map(([id, name]) => <NavLink key={id} to={'/' + id}>{name}</NavLink>)}
        <button onClick={() => signOut(auth)}>লগআউট</button>
      </aside>
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard site={site} />} />
          <Route path="/notices" element={<Notices notices={site.notices || []} />} />
          {oldTabs.map(([id]) => <Route key={id} path={'/' + id} element={<Old tab={id} />} />)}
        </Routes>
      </main>
    </div>
  );
}
