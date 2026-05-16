import { Fish } from "lucide-react";
export const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center gap-2">
    <div className="w-9 h-9 rounded-xl gradient-aqua flex items-center justify-center shadow-glow">
      <Fish className="w-5 h-5 text-white" />
    </div>
    <span className={`font-display font-bold text-xl tracking-tight ${light ? "text-white" : "text-navy"}`}>
      Sea<span className="text-turquoise">Found</span>
    </span>
  </div>
);
