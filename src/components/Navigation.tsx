import { Link, useLocation } from "react-router-dom";
import { Home, Clock, Image, Mail, Star, Gift, BookOpen, Sprout, Lock, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { path: "/home", label: "Our Story", icon: Home },
  { path: "/timeline", label: "Timeline", icon: Clock },
  { path: "/gallery", label: "Gallery", icon: Image },
  { path: "/memories", label: "Memories", icon: Image },
  { path: "/open-when", label: "Open When…", icon: Mail },
  { path: "/reasons", label: "Why You", icon: Star },
  { path: "/surprise", label: "Surprise", icon: Gift },
  { path: "/letters", label: "Letters", icon: BookOpen },
  { path: "/growth", label: "Our Growth", icon: Sprout },
  { path: "/vault", label: "Vault", icon: Lock },
  { path: "/ending", label: "Forever", icon: Heart },
];

const Navigation = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 rounded-full bg-secondary/80 p-2 backdrop-blur-sm border border-primary/20 md:hidden"
      >
        {open ? <X className="h-5 w-5 text-primary" /> : <Menu className="h-5 w-5 text-primary" />}
      </button>

      {/* Nav */}
      <nav
        className={cn(
          "fixed top-0 left-0 z-40 h-full w-56 bg-background/95 backdrop-blur-md border-r border-primary/10 transition-transform duration-300 md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full pt-16 pb-6 px-3">
          <Link to="/home" className="mb-8 px-3">
            <h2 className="font-serif text-xl text-primary">Our Little</h2>
            <h2 className="font-serif text-xl text-foreground">Universe ✨</h2>
          </Link>

          <div className="flex-1 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-body">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-background/50 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation;
