import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer className="container mx-auto px-4 pb-8 mt-20">
    <div className="bg-navy text-white rounded-3xl p-8 md:p-12 relative overflow-hidden">
      <svg className="absolute bottom-0 inset-x-0 opacity-10" viewBox="0 0 1200 80" preserveAspectRatio="none">
        <path d="M0,40 C300,80 600,0 900,40 C1050,60 1150,30 1200,40 L1200,80 L0,80 Z" fill="hsl(var(--turquoise))"/>
      </svg>
      <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Logo light />
          <p className="text-white/70 text-sm mt-4 max-w-xs">
            Marketplace hasil laut yang menghubungkan nelayan langsung dengan pembeli.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Menu</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-turquoise">Home</Link></li>
            <li><Link to="/catalog" className="hover:text-turquoise">Catalog</Link></li>
            <li><Link to="/fishermen" className="hover:text-turquoise">Nelayan</Link></li>
            <li><Link to="/about" className="hover:text-turquoise">About</Link></li>
            <li><Link to="/contact" className="hover:text-turquoise">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Kontak</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5"/> +62 812 3456 789</li>
            <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5"/> hello@seafound.id</li>
            <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5"/> Jakarta, Indonesia</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Sosial Media</h4>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-turquoise/30 flex items-center justify-center transition"><Instagram className="w-4 h-4"/></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-turquoise/30 flex items-center justify-center transition"><Facebook className="w-4 h-4"/></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-turquoise/30 flex items-center justify-center transition"><Twitter className="w-4 h-4"/></a>
          </div>
          <p className="text-xs text-white/50 mt-6">© {new Date().getFullYear()} SeaFound. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);
