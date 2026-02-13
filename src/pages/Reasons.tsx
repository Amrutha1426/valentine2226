import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const reasons = [
  { front: "Reason #1", back: "You listen without judging. You make me feel heard." },
  { front: "Reason #2", back: "You make even boring days fun. Everything is better with you." },
  { front: "Reason #3", back: "Your smile makes everything okay. It's my favorite sight." },
  { front: "Reason #4", back: "You support my dreams without hesitation." },
  { front: "Reason #5", back: "You stay calm when I overthink. You ground me." },
  { front: "Reason #6", back: "You respect me as a person. Always." },
  { front: "Reason #7", back: "You try to understand me, even when it's hard." },
  { front: "Reason #8", back: "You make me want to be a better person." },
  { front: "Reason #9", back: "You care genuinely — not for show, but from the heart." },
  { front: "Reason #10", back: "You are simply you. And that's more than enough. 💖" },
];

const Reasons = () => {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-4xl text-foreground md:text-5xl">10 Reasons You're Special</h1>
            <p className="mt-3 font-handwritten text-xl text-primary">Click each card to reveal 🌸</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, i) => {
              const isFlipped = flipped.has(i);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className={`flip-card cursor-pointer ${isFlipped ? "flipped" : ""}`}
                    onClick={() => toggle(i)}
                    style={{ minHeight: 140 }}
                  >
                    <div className="flip-card-inner relative w-full" style={{ minHeight: 140 }}>
                      {/* Front */}
                      <div className="flip-card-front absolute inset-0 flex items-center justify-center rounded-xl border border-primary/20 bg-secondary/30 p-6">
                        <span className="font-serif text-xl text-primary">{reason.front} ✨</span>
                      </div>
                      {/* Back */}
                      <div className="flip-card-back absolute inset-0 flex items-center justify-center rounded-xl border border-primary/30 bg-primary/10 p-6">
                        <p className="font-body text-sm text-foreground/90 text-center leading-relaxed">
                          {reason.back}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reasons;
