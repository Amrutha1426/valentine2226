import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import StarryBackground from "@/components/StarryBackground";
import FloatingHearts from "@/components/FloatingHearts";
import Navigation from "@/components/Navigation";
import MusicPlayer from "@/components/MusicPlayer";

const Ending = () => {
  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <FloatingHearts />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="max-w-md text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="mb-8"
            >
              <Heart className="mx-auto h-16 w-16 text-primary" fill="currentColor" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="font-serif text-2xl text-foreground leading-relaxed md:text-3xl"
            >
              "You don't have to be perfect.
              <br />
              You just have to be you.
              <br />
              <span className="text-primary">And that's more than enough for me.</span>"
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1.5 }}
              className="mt-12"
            >
              <p className="font-handwritten text-3xl text-primary">Happy Valentine's Day 💖</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.5, duration: 1.5 }}
              className="mt-8 font-body text-sm text-muted-foreground"
            >
              No matter how much time passes,
              <br />
              this space will always remind us
              <br />
              how it all started.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 6, duration: 1 }}
              className="mt-12 font-handwritten text-lg text-muted-foreground"
            >
              ~ with love, always and forever ~
            </motion.p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Ending;
