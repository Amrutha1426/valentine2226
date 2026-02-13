import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import StarryBackground from "@/components/StarryBackground";

const Welcome = () => {
  const [entered, setEntered] = useState(false);
  const navigate = useNavigate();

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => navigate("/home"), 1200);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <StarryBackground />

      <AnimatePresence>
        {!entered && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center gap-8 px-6 text-center"
          >
            {/* Decorative star */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-4xl"
            >
              ✨
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="max-w-md font-serif text-2xl italic leading-relaxed text-foreground/90 md:text-3xl"
            >
              "This is a small piece of my heart…
              <br />
              made just for you."
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              onClick={handleEnter}
              className="group relative mt-4 rounded-full border border-primary/40 bg-primary/10 px-8 py-4 font-serif text-lg text-primary transition-all hover:bg-primary/20 hover:border-primary/60 animate-pulse-glow"
            >
              <span className="relative z-10">Enter Our World 💫</span>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="font-handwritten text-lg text-muted-foreground"
            >
              ~ with love, always ~
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10 text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="text-6xl"
          >
            💖
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Welcome;
