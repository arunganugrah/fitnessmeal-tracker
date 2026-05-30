"use client";
import { useState } from "react";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err) {
      setError("Email atau Password salah. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex flex-col justify-center min-h-screen">
      <div className="text-center mb-8">
        <div className="text-5xl mb-2">🏋️</div>
        <h1 className="text-2xl font-black tracking-tight">CUTTING APP</h1>
        <p className="text-xs text-slate-400 tracking-widest mt-1">SILAKAN LOGIN</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4" method="POST">
        <div>
          <label className="text-xs font-bold text-slate-400">Email</label>
          <input type="email" name="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full mt-1 p-3 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-sm" placeholder="nama@email.com"/>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400">Password</label>
          <input type="password" name="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full mt-1 p-3 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-sm" placeholder="••••••••"/>
        </div>
        {error && <p className="text-xs text-red-400 bg-red-950/50 p-3 rounded-lg border border-red-900">{error}</p>}
        <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-700 font-bold rounded-xl shadow-lg shadow-emerald-900/30 disabled:opacity-50">
          {loading ? "Memverifikasi..." : "Masuk ke Aplikasi"}
        </button>
      </form>
    </div>
  );
}