import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import FloatingHearts from "@/components/FloatingHearts";
import MusicPlayer from "@/components/MusicPlayer";

const START_DATE = new Date("2025-08-02"); // Placeholder date

const IMAGE_URL =
  "https://literary-black-uhmvqarhan.edgeone.app/WhatsApp%20Image%202026-02-13%20at%2011.43.23%20PM.jpeg";

const HomePage = () => {
  const [elapsed, setElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = now.getTime() - START_DATE.getTime();
      setElapsed({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <FloatingHearts />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
          
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <h1 className="font-serif text-4xl font-light text-foreground md:text-6xl">
              Our Little <span className="text-primary">Universe</span> ✨
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-6 max-w-lg mx-auto font-handwritten text-xl text-muted-foreground md:text-2xl"
            >
              "You are my favorite notification, my best conversation, and my safest place."
            </motion.p>
          </motion.div>

          {/* Photo Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-12 h-64 w-64 rounded-full border-2 border-primary/30 overflow-hidden shadow-xl"
          >
            <img
              src={IMAGE_URL}
              alt="Our Memory"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Time counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-16 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-primary" />
              <p className="font-body text-sm text-muted-foreground uppercase tracking-widest">
                Time together
              </p>
            </div>

            <div className="flex gap-4 md:gap-8">
              {[
                { value: elapsed.days, label: "Days" },
                { value: elapsed.hours, label: "Hours" },
                { value: elapsed.minutes, label: "Minutes" },
                { value: elapsed.seconds, label: "Seconds" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <span className="font-serif text-3xl text-primary md:text-5xl">
                    {item.value}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground font-body uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 font-handwritten text-lg text-foreground/70">
              …and counting every beautiful moment 💕
            </p>
          </motion.div>

          {/* Navigation hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-20 flex items-center gap-2 text-muted-foreground"
          >
            <Calendar className="h-4 w-4" />
            <p className="text-sm font-body">
              Explore our memories from the menu ✨
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
