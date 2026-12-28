import { useState } from 'react';
import { ref, remove } from 'firebase/database';
import { db } from '../firebase';
import { updateSite } from '../useSite';
import categories from '../categories';

const empty = { title: '', category: categories[0], date: '', details: '' };
const today = () => new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
const input = 'w-full px-3.5 py-2 rounded-xl border border-brand-200 text-sm bg-white';

export default function Notices({ notices }) {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const set = key => e => setForm({ ...form, [key]: e.target.value });

  async function run(change) {
    setBusy(true); setMsg('');
    try {
      const r = await updateSite(change);
      if (!r.committed) throw new Error('ডেটা অনেক বড়');
      return true;
    } catch (e) { setMsg('সেভ হয়নি: ' + e.message); return false; }
    finally { setBusy(false); }
  }

  async function save(e) {
    e.preventDefault();
    const item = { ...form, id: form.id || Date.now(), date: form.date || today() };
    const ok = await run(d => {
      const list = d.notices || [];
      d.notices = form.id ? list.map(n => n.id === item.id ? item : n) : [item, ...list];
    });
    if (ok) setForm(empty);
  }

  async function del(notice) {
    if (!window.confirm('নোটিশটি ডিলিট করবেন?')) return;
    const ok = await run(d => { d.notices = d.notices.filter(n => n.id !== notice.id); });
    if (ok && notice.file?.src === 'upload') remove(ref(db, 'noticeFiles/' + notice.file.key));
  }

  return (
    <div className="space-y-6">
      <form onSubmit={save} className="space-y-6">
        <input className={input} placeholder="শিরোনাম" value={form.title} onChange={set('title')} required />
        <select className={input} value={form.category} onChange={set('category')}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <input className={input} placeholder="তারিখ (খালি রাখলে আজকের)" value={form.date} onChange={set('date')} />
        <textarea className={input} rows="3" placeholder="বিস্তারিত" value={form.details} onChange={set('details')} required />
        <button disabled={busy} className="px-8 py-3 rounded-xl bg-brand-500 font-bold">{form.id ? 'আপডেট করুন' : 'প্রকাশ করুন'}</button>
        {form.id && <button type="button" className="px-4 underline" onClick={() => setForm(empty)}>বাতিল</button>}
        <p role="alert">{msg}</p>
      </form>
      <div className="divide-y divide-brand-100">
        {notices.map(n => (
          <div key={n.id} className="py-3 flex gap-3 items-center">
            <div className="flex-1"><b>{n.title}</b><div className="text-xs">{n.category} | {n.date}</div></div>
            <button className="underline" onClick={() => setForm(n)}>এডিট</button>
            <button className="underline" disabled={busy} onClick={() => del(n)}>ডিলিট</button>
          </div>
        ))}
      </div>
    </div>
  );
}
