import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function Login() {
  const [error, setError] = useState('');
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    signInWithEmailAndPassword(auth, f.get('email'), f.get('password'))
      .catch(() => setError('ইমেইল বা পাসওয়ার্ড মেলেনি।'));
  }
  const input = 'w-full px-3.5 py-2 rounded-xl border border-brand-200 text-sm';
  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-6 space-y-6">
      <input className={input} name="email" type="email" placeholder="ইমেইল" required />
      <input className={input} name="password" type="password" placeholder="পাসওয়ার্ড" required />
      <p role="alert">{error}</p>
      <button className="px-8 py-3 rounded-xl bg-brand-500 font-bold">লগইন</button>
    </form>
  );
}
