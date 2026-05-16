import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FishCard, FishCardSkeleton } from "@/components/seafound/FishCard";
import { useFish, useFishermen } from "@/hooks/useStore";
import { categories } from "@/data/mockData";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Catalog = () => {
  const { fish, loading } = useFish();
  const { fishermen } = useFishermen();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<typeof categories[number]>("Semua");
  useScrollReveal();

  const filtered = useMemo(() => fish.filter(f =>
    (cat === "Semua" || f.category === cat) &&
    f.name.toLowerCase().includes(q.toLowerCase())
  ), [fish, q, cat]);

  return (
    <section className="pt-32 pb-12 container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-navy">
          Hasil Tangkapan <span className="text-gradient">Terbaru</span>
        </h1>
        <p className="text-muted-foreground mt-3">Katalog hasil laut segar langsung dari pelabuhan ke meja Anda.</p>
      </div>

      <div className="mt-10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Cari ikan, udang, cumi..."
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-border focus:border-turquoise focus:ring-2 focus:ring-turquoise/30 outline-none text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={"px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition " + (cat === c ? "bg-navy text-white" : "bg-white border border-border text-muted-foreground hover:border-turquoise")}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <FishCardSkeleton key={i} />)
          : filtered.length === 0
          ? (
            <p className="col-span-full text-center text-muted-foreground py-16">
              {fish.length === 0
                ? "Belum ada produk. Tambahkan lewat halaman Admin."
                : "Tidak ada hasil untuk pencarian ini."}
            </p>
          )
          : filtered.map((f, i) => (
            <FishCard
              key={f.id}
              fish={f}
              fisherman={fishermen.find(x => x.id === f.fishermanId)}
              idx={i}
            />
          ))
        }
      </div>
    </section>
  );
};
export default Catalog;
