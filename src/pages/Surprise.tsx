import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "lucide-react";
import confetti from "canvas-confetti";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const Surprise = () => {
  const [opened, setOpened] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#e88bab", "#f5c6d0", "#a78bfa", "#fbbf24", "#fff"],
    });
  };

  const handleYes = () => {
    setAnswered(true);
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#e88bab", "#f5c6d0", "#ff6b9d"],
    });
  };

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="flex min-h-screen items-center justify-center px-6 py-20">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="box"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-8"
                >
                  <div className="mx-auto h-40 w-40 rounded-2xl border-2 border-primary/40 bg-primary/10 flex items-center justify-center animate-pulse-glow">
                    <Gift className="h-16 w-16 text-primary" />
                  </div>
                </motion.div>

                <p className="font-handwritten text-2xl text-foreground mb-6">
                  Click only if you promise to smile 😊
                </p>

                <button
                  onClick={handleOpen}
                  className="rounded-full border border-primary/40 bg-primary/10 px-8 py-3 font-serif text-lg text-primary transition-all hover:bg-primary/20 hover:scale-105"
                >
                  Open Surprise 🎁
                </button>
              </motion.div>
            ) : !answered ? (
              <motion.div
                key="message"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-lg text-center"
              >
                <span className="text-5xl mb-6 block">🎉</span>

                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
                  You know what? You are the most amazing person I've ever met. Not because you're perfect — but
                  because you're real. You're kind when you don't have to be. You're strong even when you feel
                  weak. You make me believe in good things. Every single day with you feels like a gift I didn't
                  deserve but somehow got anyway. Thank you for being in my life. Thank you for being you. 💖
                </p>

                <div className="border-t border-primary/20 pt-8 mt-8">
                  <p className="font-serif text-2xl text-foreground mb-6">
                    Will you be my forever favorite person? 💕
                  </p>

                  <div className="flex flex-wrap justify-center gap-3">
                    <button onClick={handleYes} className="rounded-full bg-primary/20 border border-primary/40 px-6 py-2 font-body text-primary hover:bg-primary/30 transition-all">
                      YES 💖
                    </button>
                    <button onClick={handleYes} className="rounded-full bg-primary/20 border border-primary/40 px-6 py-2 font-body text-primary hover:bg-primary/30 transition-all">
                      YES DEFINITELY 💕
                    </button>
                    <button onClick={handleYes} className="rounded-full bg-primary/20 border border-primary/40 px-6 py-2 font-body text-primary hover:bg-primary/30 transition-all">
                      YES OBVIOUSLY 😌
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="answer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-6xl block mb-6"
                >
                  💖
                </motion.span>
                <p className="font-serif text-3xl text-foreground">I knew you'd say yes 😊</p>
                <p className="mt-4 font-handwritten text-xl text-primary">Forever and always ✨</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Surprise;
