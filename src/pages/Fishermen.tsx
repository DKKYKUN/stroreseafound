import { FishermanCard } from "@/components/seafound/FishermanCard";
import { useFishermen } from "@/hooks/useStore";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Fishermen = () => {
  useScrollReveal();
  const { fishermen } = useFishermen();
  return (
    <section className="pt-32 pb-12 container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-navy">Profil <span className="text-gradient">Nelayan</span></h1>
        <p className="text-muted-foreground mt-3">Bertemu dengan nelayan terverifikasi di seluruh Indonesia.</p>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {fishermen.map((f, i) => <FishermanCard key={f.id} f={f} idx={i}/>)}
      </div>
    </section>
  );
};
export default Fishermen;
