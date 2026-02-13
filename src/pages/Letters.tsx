import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const lettersList = [
  {
    id: 1,
    title: "Valentine's Day 2026 💌",
    date: "February 14, 2026",
    content:
      "My dearest,\n\nToday is Valentine's Day, and I wanted to put into words what my heart has been feeling. You are my favorite part of every single day. Not because of grand gestures, but because of the small things — the way you check on me, the way you laugh at my silly jokes, the way you make ordinary moments feel extraordinary.\n\nThank you for being patient with me. Thank you for choosing me, even on the days when I'm not easy to love. You make me believe that real love isn't loud — it's quiet, steady, and sure.\n\nI love you more than any words on this page could ever say.\n\nForever yours 💕",
  },
  {
    id: 2,
    title: "Your Birthday Letter 🎂",
    date: "Your Special Day",
    content:
      "Happy Birthday, my love! 🎂\n\nToday the world got a little brighter because you were born. I hope you know how special you are — not just to me, but to everyone whose life you touch.\n\nOn your birthday, I don't wish for you to change. I wish for you to see yourself the way I see you — kind, strong, beautiful inside and out. You deserve every good thing coming your way.\n\nHere's to another year of us. Another year of laughter, growth, and love.\n\nHappy Birthday, my favorite person. 🌟",
  },
  {
    id: 3,
    title: "When Things Got Hard 🌧️",
    date: "A Day We Grew",
    content:
      "Hey…\n\nI know we've had our tough moments. Days when things didn't feel easy, when words came out wrong, when silence felt louder than anything we could say.\n\nBut I want you to know — I never once wanted to give up. Not on you. Not on us. Because what we have is worth fighting for. We're not perfect, and that's okay. What matters is that we chose to stay, to talk, to try again.\n\nEvery hard moment made us stronger. And I wouldn't trade our journey for anything.\n\nI'm with you — through all of it. 💙",
  },
  {
    id: 4,
    title: "Just Because 🌸",
    date: "No special reason",
    content:
      "Hi you,\n\nThere's no special occasion today. No birthday, no anniversary, no holiday. I just wanted to tell you something:\n\nI appreciate you.\n\nNot because of what you do for me, but because of who you are. The way you care about people. The way you try your best every day. The way you still make my heart flutter even in the most ordinary moments.\n\nYou are loved. Deeply, genuinely, and endlessly.\n\nJust thought you should know. 💕",
  },
];

const Letters = () => {
  const [openId, setOpenId] = useState<number | null>(null);
  const openLetter = lettersList.find((l) => l.id === openId);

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
            <h1 className="font-serif text-4xl text-foreground md:text-5xl">Letters For You</h1>
            <p className="mt-3 font-handwritten text-xl text-primary">Words from my heart to yours 💌</p>
          </motion.div>

          <div className="space-y-4">
            {lettersList.map((letter, i) => (
              <motion.button
                key={letter.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setOpenId(letter.id)}
                className="w-full flex items-center gap-4 rounded-xl border border-primary/10 bg-secondary/20 p-5 text-left transition-all hover:border-primary/30 hover:bg-secondary/30 group"
              >
                <BookOpen className="h-6 w-6 text-primary/60 group-hover:text-primary transition-colors" />
                <div>
                  <h3 className="font-serif text-lg text-foreground">{letter.title}</h3>
                  <p className="text-xs text-muted-foreground font-body">{letter.date}</p>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center font-handwritten text-lg text-muted-foreground mt-12"
          >
            New letters will be added with time… 📝
          </motion.p>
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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full max-h-[80vh] overflow-y-auto rounded-2xl border border-primary/20 bg-card p-8"
            >
              <button
                onClick={() => setOpenId(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <h2 className="font-serif text-2xl text-foreground mb-1">{openLetter.title}</h2>
              <p className="text-xs text-muted-foreground font-body mb-6">{openLetter.date}</p>

              <div className="font-body text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {openLetter.content}
              </div>

              <p className="mt-8 text-center font-handwritten text-primary text-lg">
                With love, always 💕
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Letters;
