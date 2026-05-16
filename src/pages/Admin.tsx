import { useState } from "react";
import { toast } from "sonner";
import { LogOut, Plus, Trash2, Edit3, Save, X, Lock, Fish as FishIcon, Users } from "lucide-react";
import { useAdmin, useFish, useFishermen, formatRp } from "@/hooks/useStore";
import { Fish, Fisherman } from "@/data/mockData";

const emptyFish: Omit<Fish, "id"> = {
  name: "", category: "Ikan", price: 0, stock: 0, unit: "kg",
  description: "", image: "", fishermanId: "f1",
};

const FishForm = ({
  draft, setDraft, fishermen, onSave, onCancel,
}: {
  draft: Omit<Fish, "id">;
  setDraft: (d: Omit<Fish, "id">) => void;
  fishermen: Fisherman[];
  onSave: () => void;
  onCancel: () => void;
}) => (
  <div className="grid md:grid-cols-2 gap-3 p-4 bg-aqua/10 rounded-xl mt-3">
    <input placeholder="Nama" value={draft.name} onChange={e => setDraft({...draft, name: e.target.value})} className="px-3 py-2 rounded-lg border border-border text-sm"/>
    <select value={draft.category} onChange={e => setDraft({...draft, category: e.target.value as Fish["category"]})} className="px-3 py-2 rounded-lg border border-border text-sm">
      {["Ikan","Udang","Cumi","Kepiting","Kerang"].map(c => <option key={c}>{c}</option>)}
    </select>
    <input type="number" placeholder="Harga" value={draft.price || ""} onChange={e => setDraft({...draft, price: +e.target.value})} className="px-3 py-2 rounded-lg border border-border text-sm"/>
    <input type="number" placeholder="Stok" value={draft.stock || ""} onChange={e => setDraft({...draft, stock: +e.target.value})} className="px-3 py-2 rounded-lg border border-border text-sm"/>
    <input placeholder="URL Gambar" value={draft.image} onChange={e => setDraft({...draft, image: e.target.value})} className="px-3 py-2 rounded-lg border border-border text-sm md:col-span-2"/>
    <select value={draft.fishermanId} onChange={e => setDraft({...draft, fishermanId: e.target.value})} className="px-3 py-2 rounded-lg border border-border text-sm md:col-span-2">
      {fishermen.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
    </select>
    <textarea placeholder="Deskripsi" value={draft.description} onChange={e => setDraft({...draft, description: e.target.value})} className="px-3 py-2 rounded-lg border border-border text-sm md:col-span-2 resize-none" rows={2}/>
    <div className="flex gap-2 md:col-span-2">
      <button onClick={onSave} className="flex-1 py-2.5 rounded-lg gradient-aqua text-navy font-semibold text-sm flex items-center justify-center gap-1"><Save className="w-4 h-4"/>Simpan</button>
      <button onClick={onCancel} className="flex-1 py-2.5 rounded-lg bg-white border border-border text-sm flex items-center justify-center gap-1"><X className="w-4 h-4"/>Batal</button>
    </div>
  </div>
);

const AdminLogin = () => {
  const { login } = useAdmin();
  const [u, setU] = useState(""); const [p, setP] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(u, p)) toast.success("Selamat datang admin!");
    else toast.error("Username atau password salah");
  };
  return (
    <section className="pt-32 pb-12 container mx-auto px-4 min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white rounded-3xl p-8 md:p-10 shadow-soft w-full max-w-md animate-scale-in">
        <div className="w-14 h-14 rounded-2xl gradient-aqua flex items-center justify-center mx-auto"><Lock className="w-7 h-7 text-navy"/></div>
        <h1 className="font-display font-bold text-2xl text-navy text-center mt-5">Admin Login</h1>
        <p className="text-center text-xs text-muted-foreground mt-1">Username: admin · Password: admin123</p>
        <div className="mt-6 space-y-4">
          <input value={u} onChange={e => setU(e.target.value)} placeholder="Username"
            className="w-full px-4 py-3 rounded-xl border border-border focus:border-turquoise outline-none text-sm"/>
          <input type="password" value={p} onChange={e => setP(e.target.value)} placeholder="Password"
            className="w-full px-4 py-3 rounded-xl border border-border focus:border-turquoise outline-none text-sm"/>
          <button className="w-full py-3.5 rounded-xl gradient-aqua text-navy font-semibold shadow-glow hover:opacity-90 transition">Login</button>
        </div>
      </form>
    </section>
  );
};

const Admin = () => {
  const { isAdmin, logout } = useAdmin();
  const { fish, add, update, remove } = useFish();
  const { fishermen } = useFishermen();
  const [tab, setTab] = useState<"fish" | "fishermen">("fish");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<Fish, "id">>(emptyFish);
  const [showAdd, setShowAdd] = useState(false);

  if (!isAdmin) return <AdminLogin />;

  const startEdit = (f: Fish) => { setEditing(f.id); setDraft(f); };
  const saveEdit = () => {
    if (!editing) return;
    update(editing, draft);
    setEditing(null); toast.success("Ikan diperbarui");
  };
  const submitAdd = () => {
    if (!draft.name || !draft.image) { toast.error("Nama dan gambar wajib"); return; }
    add(draft); setDraft(emptyFish); setShowAdd(false); toast.success("Ikan ditambahkan");
  };

  return (
    <section className="pt-28 pb-12 container mx-auto px-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display font-bold text-3xl text-navy">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">Kelola hasil laut & nelayan SeaFound</p>
        </div>
        <button onClick={logout} className="px-4 py-2 rounded-xl bg-white border border-border text-sm flex items-center gap-2 hover:border-destructive hover:text-destructive transition">
          <LogOut className="w-4 h-4"/> Logout
        </button>
      </div>

      <div className="mt-6 flex gap-2">
        {[
          { k: "fish", label: "Hasil Laut", icon: FishIcon },
          { k: "fishermen", label: "Nelayan", icon: Users },
        ].map(t => (
          <button key={t.k} onClick={() => setTab(t.k as any)}
            className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition ${
              tab === t.k ? "bg-navy text-white" : "bg-white border border-border text-muted-foreground"
            }`}>
            <t.icon className="w-4 h-4"/> {t.label}
          </button>
        ))}
      </div>

      {tab === "fish" && (
        <div className="mt-6">
          <button onClick={() => { setShowAdd(true); setDraft(emptyFish); }}
            className="px-4 py-2.5 rounded-xl gradient-aqua text-navy font-semibold text-sm flex items-center gap-2 shadow-glow">
            <Plus className="w-4 h-4"/> Tambah Ikan
          </button>
          {showAdd && <FishForm draft={draft} setDraft={setDraft} fishermen={fishermen} onSave={submitAdd} onCancel={() => setShowAdd(false)}/>}

          <div className="mt-6 bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted text-navy text-left">
                  <tr>
                    <th className="px-4 py-3">Gambar</th>
                    <th className="px-4 py-3">Nama</th>
                    <th className="px-4 py-3">Kategori</th>
                    <th className="px-4 py-3">Harga</th>
                    <th className="px-4 py-3">Stok</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {fish.map(f => (
                    <tr key={f.id} className="border-t border-border">
                      <td className="px-4 py-3"><img src={f.image} className="w-12 h-12 rounded-lg object-cover" alt=""/></td>
                      <td className="px-4 py-3 font-medium text-navy">{f.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{f.category}</td>
                      <td className="px-4 py-3 text-turquoise font-semibold">{formatRp(f.price)}</td>
                      <td className="px-4 py-3">{f.stock} {f.unit}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1">
                          <button onClick={() => startEdit(f)} className="p-2 rounded-lg hover:bg-aqua/20 text-navy"><Edit3 className="w-4 h-4"/></button>
                          <button onClick={() => { remove(f.id); toast.success("Ikan dihapus"); }} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive"><Trash2 className="w-4 h-4"/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {editing && (
              <div className="p-4 border-t border-border">
                <p className="text-sm font-semibold text-navy">Edit Ikan</p>
                <FishForm draft={draft} setDraft={setDraft} fishermen={fishermen} onSave={saveEdit} onCancel={() => setEditing(null)}/>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "fishermen" && (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fishermen.map(f => (
            <div key={f.id} className="bg-white rounded-2xl p-5 shadow-card flex gap-4">
              <img src={f.photo} className="w-16 h-16 rounded-xl object-cover" alt=""/>
              <div className="flex-1">
                <p className="font-display font-semibold text-navy">{f.name}</p>
                <p className="text-xs text-muted-foreground">{f.location}</p>
                <p className="text-xs text-turquoise mt-1">{f.specialty} · {f.experience}</p>
              </div>
            </div>
          ))}
          <p className="text-xs text-muted-foreground col-span-full">Edit lengkap profil nelayan tersedia di pengembangan selanjutnya.</p>
        </div>
      )}
    </section>
  );
};
export default Admin;
