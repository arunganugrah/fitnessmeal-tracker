"use client";
import { useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { FOODS_DB } from "@/lib/foodsData";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [userProfile, setUserProfile] = useState(null);
  const [bbNow, setBbNow] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [foodResults, setFoodResults] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("sarapan");
  const [todayMeals, setTodayMeals] = useState({ sarapan: [], siang: [], snack: [], malam: [] });
  const router = useRouter();

  const todayISO = () => new Date().toISOString().slice(0, 10);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserProfile(data.profile);
        setBbNow(data.bbNow || data.profile.bbNow);
        if (data.mealsByDate?.[todayISO()]) {
          setTodayMeals(data.mealsByDate[todayISO()]);
        }
      }
    });
    return unsub;
  }, [router]);

  const handleFoodSearch = (text) => {
    setSearchQuery(text);
    if (!text.trim()) {
      setFoodResults([]);
      return;
    }
    const filtered = FOODS_DB.filter(f => 
      f.name.toLowerCase().includes(text.toLowerCase()) || 
      f.cat.toLowerCase().includes(text.toLowerCase())
    ).slice(0, 5);
    setFoodResults(filtered);
  };

  const addMealToSlot = async (food) => {
    const updatedMeals = {
      ...todayMeals,
      [selectedSlot]: [...todayMeals[selectedSlot], food]
    };
    setTodayMeals(updatedMeals);
    
    const user = auth.currentUser;
    await setDoc(doc(db, "users", user.uid), {
      mealsByDate: {
        [todayISO()]: updatedMeals
      }
    }, { merge: true });
    
    setSearchQuery("");
    setFoodResults([]);
  };

  if (!userProfile) return <div className="text-center p-10 text-slate-400">Sinkronisasi Data Peserta...</div>;

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="p-4 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-2xl shadow-xl flex justify-between items-center">
        <div>
          <p className="text-xs text-emerald-200">Peserta Mentoring:</p>
          <h2 className="text-lg font-black text-white">{userProfile.name}</h2>
        </div>
        <button onClick={() => auth.signOut()} className="text-xs bg-black/20 px-3 py-1.5 rounded-lg text-white font-medium">Keluar</button>
      </div>

      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <h3 className="text-sm font-bold text-slate-300 mb-2">⚖️ Berat Badan Hari Ini</h3>
        <div className="flex gap-2">
          <input type="number" value={bbNow} onChange={e => setBbNow(e.target.value)} className="flex-1 p-2.5 bg-slate-950 border border-slate-800 rounded-lg outline-none text-emerald-400 font-bold text-lg" />
          <button className="bg-emerald-600 text-white px-4 font-bold text-xs rounded-lg uppercase tracking-wide">Simpan</button>
        </div>
      </div>

      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-300">🍎 Log Nutrisi (Database Excel)</h3>
          <select value={selectedSlot} onChange={e => setSelectedSlot(e.target.value)} className="bg-slate-950 border border-slate-800 text-xs p-1.5 rounded-lg font-bold text-emerald-400 outline-none">
            <option value="sarapan">🌅 Sarapan</option>
            <option value="siang">☀️ Makan Siang</option>
            <option value="snack">🍎 Snack Sore</option>
            <option value="malam">🌙 Makan Malam</option>
          </select>
        </div>

        <div className="relative">
          <input type="text" value={searchQuery} onChange={e => handleFoodSearch(e.target.value)} placeholder="Kandungan Excel: Nasi, Ayam Dada, Putih Telur..." className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs outline-none focus:border-emerald-500 text-slate-200" />
          {foodResults.length > 0 && (
            <div className="absolute top-full left-0 w-full bg-slate-900 border border-slate-800 rounded-xl mt-1 z-50 overflow-hidden shadow-2xl">
              {foodResults.map((food, idx) => (
                <div key={idx} onClick={() => addMealToSlot(food)} className="p-3 border-b border-slate-800/60 last:border-0 hover:bg-slate-950 cursor-pointer flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-slate-200">{food.name} <span className="text-[10px] text-slate-500 font-normal">({food.porsi})</span></p>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">P: {food.pro}g | K: {food.kar}g | L: {food.lem}g</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-500">{food.kal} kkal</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-2 space-y-1.5">
          <p className="text-[10px] uppercase font-black tracking-widest text-slate-500">Menu Makan Terpilih:</p>
          {todayMeals[selectedSlot]?.length === 0 ? (
            <p className="text-xs text-slate-500 italic">Belum ada data makan masuk.</p>
          ) : (
            todayMeals[selectedSlot]?.map((item, i) => (
              <div key={i} className="flex justify-between items-center p-2.5 bg-slate-950 rounded-lg border border-slate-800/40">
                <span className="text-xs text-slate-300 font-medium">{item.name}</span>
                <span className="text-xs font-bold text-emerald-500">{item.kal} kkal</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}