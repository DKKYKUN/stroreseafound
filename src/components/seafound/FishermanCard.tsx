import { MapPin, Star, Briefcase, MessageCircle } from "lucide-react";
import { Fisherman } from "@/data/mockData";
import { waLink } from "@/hooks/useStore";

export const FishermanCard = ({ f, idx = 0 }: { f: Fisherman; idx?: number }) => (
  <div className="bg-white rounded-3xl shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 p-6 scroll-reveal"
    style={{ transitionDelay: `${idx * 70}ms` }}>
    <div className="flex flex-col items-center text-center">
      <div className="relative">
        <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-aqua/40">
          <img src={f.photo} alt={f.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <span className="absolute -bottom-1 -right-1 bg-turquoise text-navy text-[10px] font-bold px-2 py-0.5 rounded-full shadow">Verified</span>
      </div>
      <h3 className="font-display font-bold text-navy mt-4">{f.name}</h3>
      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3"/>{f.location}</p>
      <div className="flex items-center gap-1 mt-2 text-xs">
        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"/>
        <span className="font-semibold text-navy">{f.rating}</span>
        <span className="text-muted-foreground">({f.reviews} reviews)</span>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        <span className="text-[10px] px-2.5 py-1 rounded-full bg-secondary text-navy font-medium">{f.specialty}</span>
        <span className="text-[10px] px-2.5 py-1 rounded-full bg-secondary text-navy font-medium flex items-center gap-1"><Briefcase className="w-3 h-3"/>{f.experience}</span>
      </div>
      <a href={waLink(f.phone, `Halo ${f.name}, saya tertarik dengan hasil tangkapan Anda di SeaFound.`)}
        target="_blank" rel="noreferrer"
        className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl gradient-aqua text-navy font-semibold text-sm hover:opacity-90 transition">
        <MessageCircle className="w-4 h-4"/> Hubungi Nelayan
      </a>
    </div>
  </div>
);
