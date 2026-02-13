import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, Eye, EyeOff } from "lucide-react";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const SECRET_PASSWORD = "iloveyou"; // Placeholder password

const Vault = () => {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === SECRET_PASSWORD) {
      setUnlocked(true);
      setError("");
    } else {
      setError("Nice try 😏 That's not the password!");
      setPassword("");
    }
  };

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="flex min-h-screen items-center justify-center px-6 py-20">
          {!unlocked ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-sm w-full text-center"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Lock className="mx-auto h-16 w-16 text-primary/60 mb-6" />
              </motion.div>

              <h1 className="font-serif text-3xl text-foreground mb-3">Secret Memory Vault</h1>
              <p className="font-body text-sm text-muted-foreground mb-8">
                Only someone who knows me well can enter 🔑
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter the password…"
                    className="w-full rounded-xl border border-primary/20 bg-secondary/30 px-4 py-3 pr-10 text-center font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-handwritten text-primary text-sm"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl border border-primary/30 bg-primary/10 py-3 font-serif text-primary transition-all hover:bg-primary/20"
                >
                  Unlock 🔓
                </button>
              </form>

              <p className="mt-6 text-xs text-muted-foreground font-body">
                Hint: Something you say to someone you love 💕
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg w-full text-center"
            >
              <Unlock className="mx-auto h-12 w-12 text-primary mb-6" />
              <h2 className="font-serif text-3xl text-foreground mb-6">Welcome to Our Secret Place 💖</h2>

              <div className="space-y-6 text-left">
                <div className="rounded-xl border border-primary/20 bg-secondary/20 p-6">
                  <h3 className="font-serif text-lg text-primary mb-3">My Deepest Confession</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    There are things I sometimes find hard to say out loud. So I'll write them here, in our
                    secret space. You changed my life in ways I never expected. Before you, I didn't know what
                    it felt like to be truly understood. You see me — all of me — and you still choose to stay.
                    That means everything. 💕
                  </p>
                </div>

                <div className="rounded-xl border border-primary/20 bg-secondary/20 p-6">
                  <h3 className="font-serif text-lg text-primary mb-3">What I'll Never Say Enough</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    Thank you. For being patient. For being kind. For loving me in a way that feels like home.
                    I don't say it enough, but I'm grateful for you every single day. You are my peace in a
                    chaotic world. 🌙
                  </p>
                </div>
              </div>

              <p className="mt-8 font-handwritten text-xl text-primary">
                This vault is only for us 🔐✨
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Vault;
