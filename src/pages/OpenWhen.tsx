import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const letters = [
  {
    id: 1,
    label: "Open When You're Sad 😢",
    emoji: "😢",
    color: "from-blue-500/20 to-primary/20",
    message:
      "Hey… I know things feel heavy right now. But I want you to know — you are so much stronger than you think. Whatever is weighing you down, it won't last forever. And even on your worst days, you are still my favorite person. Take a deep breath. I'm always here. 💙",
  },
  {
    id: 2,
    label: "Open When You Miss Me 🥺",
    emoji: "🥺",
    color: "from-pink-500/20 to-primary/20",
    message:
      "If you're reading this, I miss you too. Right now, wherever I am, I'm probably thinking of you. Close your eyes and imagine me right beside you — because in my heart, I always am. 💕",
  },
  {
    id: 3,
    label: "Open When You Feel Proud 🏆",
    emoji: "🏆",
    color: "from-yellow-500/20 to-primary/20",
    message:
      "YES! You did it! I always knew you would. You work so hard and you deserve every single win. I'm your biggest fan, always cheering the loudest. Never stop believing in yourself — because I never will. 🌟",
  },
  {
    id: 4,
    label: "Open When You Need Motivation 💪",
    emoji: "💪",
    color: "from-green-500/20 to-primary/20",
    message:
      "You've come so far already. Don't look at how far you have to go — look at how much you've already conquered. You're capable of incredible things. And when you feel like giving up, remember: I believe in you more than you believe in yourself. Now go show the world. 🔥",
  },
  {
    id: 5,
    label: "Open on Valentine's Day 💝",
    emoji: "💝",
    color: "from-red-500/20 to-primary/20",
    message:
      "Happy Valentine's Day, my love. 💖 Today isn't about grand gestures or expensive gifts. It's about us — our laughter, our late-night talks, our silly moments. You make every ordinary day feel extraordinary. Thank you for being you. I love every version of you. 💕",
  },
  {
    id: 6,
    label: "Open When You're Happy 😊",
    emoji: "😊",
    color: "from-amber-500/20 to-primary/20",
    message:
      "You're happy right now and that makes my whole heart glow. Your happiness is the most beautiful thing in the world. Keep smiling — you light up everything around you. I'm so grateful I get to witness your joy. ✨",
  },
  {
    id: 7,
    label: "Open When You Doubt Yourself 🤔",
    emoji: "🤔",
    color: "from-purple-500/20 to-primary/20",
    message:
      "Stop. Right now. You are enough. You have always been enough. The world is better because you're in it. Don't let doubt steal your magic. You are talented, kind, smart, and loved. And if you don't believe it today, believe it because I'm telling you. 💜",
  },
];

const OpenWhen = () => {
  const [openId, setOpenId] = useState<number | null>(null);
  const openLetter = letters.find((l) => l.id === openId);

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
            <h1 className="font-serif text-4xl text-foreground md:text-5xl">"Open When…" Letters</h1>
            <p className="mt-3 font-handwritten text-xl text-primary">
              Click an envelope when you need it most 💌
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {letters.map((letter, i) => (
              <motion.button
                key={letter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setOpenId(letter.id)}
                className={`group relative overflow-hidden rounded-xl border border-primary/10 bg-gradient-to-br ${letter.color} p-6 text-left transition-all hover:border-primary/30 hover:scale-[1.02]`}
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="font-body text-sm text-foreground">{letter.label}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground font-body">Click to open…</p>
              </motion.button>
            ))}
          </div>
        </div>
      </main>

      {/* Letter modal */}
      <AnimatePresence>
        {openLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-6"
            onClick={() => setOpenId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-2xl border border-primary/20 bg-card p-8"
            >
              <button
                onClick={() => setOpenId(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-6">
                <span className="text-4xl">{openLetter.emoji}</span>
                <h2 className="mt-3 font-serif text-xl text-foreground">{openLetter.label}</h2>
              </div>

              <p className="font-body text-sm text-muted-foreground leading-relaxed text-center">
                {openLetter.message}
              </p>

              <p className="mt-6 text-center font-handwritten text-primary">
                With all my love 💕
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OpenWhen;
