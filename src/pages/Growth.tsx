import { useState } from "react";
import { motion } from "framer-motion";
import { Sprout, Heart, CheckCircle2, Circle, MapPin, Film, BookOpen, Target } from "lucide-react";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const promises = [
  "I promise to listen — even when I don't fully understand.",
  "I promise to respect you — always.",
  "I promise to communicate honestly — even when it's hard.",
  "I promise to grow with you — not apart from you.",
  "I promise to choose us — every single day.",
  "I promise to support your dreams — as if they were my own.",
];

const bucketListItems = [
  { text: "Watch a sunrise together", icon: "🌅", done: false },
  { text: "Cook a meal together", icon: "🍳", done: false },
  { text: "Go on a road trip", icon: "🚗", done: false },
  { text: "Visit the mountains", icon: "🏔️", done: false },
  { text: "Have a movie marathon", icon: "🎬", done: false },
  { text: "Write letters to our future selves", icon: "✉️", done: false },
  { text: "Learn something new together", icon: "📚", done: false },
  { text: "Celebrate 1 year together", icon: "🎂", done: false },
];

const Growth = () => {
  const [bucketList, setBucketList] = useState(bucketListItems);

  const toggleItem = (index: number) => {
    setBucketList((prev) =>
      prev.map((item, i) => (i === index ? { ...item, done: !item.done } : item))
    );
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
            <h1 className="font-serif text-4xl text-foreground md:text-5xl">How We've Grown 🌱</h1>
            <p className="mt-3 font-handwritten text-xl text-primary">
              And the promises that keep us strong
            </p>
          </motion.div>

          {/* Promises */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="font-serif text-2xl text-foreground mb-6 flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" /> Future Promises
            </h2>
            <div className="space-y-3">
              {promises.map((promise, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3 rounded-lg border border-primary/10 bg-secondary/20 p-4"
                >
                  <Sprout className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <p className="font-body text-sm text-muted-foreground">{promise}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bucket List */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="font-serif text-2xl text-foreground mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" /> Our Bucket List
            </h2>
            <div className="space-y-3">
              {bucketList.map((item, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  onClick={() => toggleItem(i)}
                  className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
                    item.done
                      ? "border-primary/30 bg-primary/10"
                      : "border-primary/10 bg-secondary/20 hover:border-primary/20"
                  }`}
                >
                  {item.done ? (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                  <span className="text-lg mr-2">{item.icon}</span>
                  <span className={`font-body text-sm ${item.done ? "text-primary line-through" : "text-muted-foreground"}`}>
                    {item.text}
                  </span>
                  {item.done && <span className="ml-auto text-xs text-primary font-body">Done ❤️</span>}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Growth;
