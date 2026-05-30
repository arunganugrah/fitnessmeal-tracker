"use client";
import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bbAwal, setBbAwal] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [goal, setGoal] = useState("cutting");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      
      await setDoc(doc(db, "users", res.user.uid), {
        profile: {
          name: name,
          email: email,
          bbAwal: parseFloat(bbAwal),
          tinggi: parseFloat(tinggi),
          goal: goal,
          startDate: new Date().toISOString().slice(0, 10),
        },
        bbNow: parseFloat(bbAwal),
        weightHistory: [{ date: new Date().toISOString().slice(0, 10), bb: parseFloat(bbAwal) }],
        mealsByDate: {}
      });

      setStatus("Pendaftaran sukses! Membuka halaman dashboard...");
      setTimeout(() => router.push("/dashboard"), 1500);

    } catch (err) {
      setStatus("Gagal mendaftarkan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex flex-col justify-center min-h-screen">
      <div className="text-center mb-6">
        <div className="text-5xl mb-2">📝</div>
        <h1 className="text-2xl font-black tracking-tight">BUAT AKUN BARU</h1>
        <p className="text-xs text-slate-400 mt-1">Sistem Pengisian Data Mandiri Peserta</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4 bg-slate-900 p-5 rounded-2xl border border-slate-800" method="POST">
        <div>
          <label className="text-xs font-bold text-slate-400">Nama Lengkap</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full mt-1 p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-xs text-slate-200" placeholder="Nama lengkap Anda..." />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400">Email Aktif</label>
          <input type="email" name="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full mt-1 p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-xs text-slate-200" placeholder="nama@email.com" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400">Password</label>
          <input type="password" name="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full mt-1 p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-xs text-slate-200" placeholder="Minimal 6 karakter..." />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-slate-400">BB Awal (kg)</label>
            <input type="number" step="0.1" value={bbAwal} onChange={e => setBbAwal(e.target.value)} required className="w-full mt-1 p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-xs text-slate-200" placeholder="70" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400">Tinggi (cm)</label>
            <input type="number" value={tinggi} onChange={e => setTinggi(e.target.value)} required className="w-full mt-1 p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-xs text-slate-200" placeholder="170" />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400">Pilihan Pola Target</label>
          <select value={goal} onChange={e => setGoal(e.target.value)} className="w-full mt-1 p-3 bg-slate-950 border border-slate-800 rounded-xl outline-none text-xs text-emerald-400 font-bold">
            <option value="cutting">🔥 Cutting (Defisit Kalori)</option>
            <option value="bulking">💪 Bulking (Massa Otot)</option>
          </select>
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-700 font-bold text-sm uppercase rounded-xl tracking-wider disabled:opacity-50">
          {loading ? "Menyimpan data..." : "Daftar Akun & Masuk"}
        </button>
      </form>
    </div>
  );
}