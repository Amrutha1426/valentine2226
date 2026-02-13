import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const milestones = [
  { 
    year: "2025",
    events: [
      { 
        date: "August 2", 
        title: "The Day We First Talked 💬", 
        message: "That first conversation changed everything. I didn't know it yet, but my favorite person just walked into my life.", 
        icon: "💬",
        image: "https://www.shutterstock.com/image-vector/silhouette-man-kneeling-propose-marriage-260nw-2648042413.jpg"
      },
      { 
        date: "August 3", 
        title: "First Long Call 📱", 
        message: "We talked for hours and it felt like minutes. I knew then that you were special.", 
        icon: "📱",
        image: "https://thumbs.dreamstime.com/b/charming-illustration-depicting-couple-maintaining-their-connection-long-distance-phone-call-man-stands-inside-rose-400193040.jpg"
      },
      {
        date: "August 9", 
        title: "The Day I Realized 💖", 
        message: "I realized I liked you more than I'd ever admit. But my heart already knew.", 
        icon: "💖",
        image: "https://img.freepik.com/free-photo/selflove-illustrated-anime-style_23-2151103315.jpg?semt=ais_user_personalization&w=740&q=80"
      },
      { 
        date: "September 28", 
        title: "First Selfie Together 📸", 
        message: "Our first photo together. My favorite picture in the world.", 
        icon: "📸",
        image: "https://thumbs.dreamstime.com/b/close-up-anime-style-image-smiling-young-woman-man-generative-ai-happy-anime-couple-taking-selfie-351604098.jpg"
      },
    ],
  },
  {
    year: "2026",
    events: [
      { 
        date: "Jan 1", 
        title: "First New Year 💝", 
        message: "Our first new year started together. The first of many to come.", 
        icon: "💝",
        image: "https://img.freepik.com/free-photo/beautiful-anime-couple-new-year-s-eve_23-2151037964.jpg"
      },
      { 
        date: "Jan 18", 
        title: "Funniest Moment 😂", 
        message: "Remember when we couldn't stop laughing? That's my favorite memory and the most embarrassed one.", 
        icon: "😂",
        image: "https://media.craiyon.com/2025-08-13/3y8NrhytSSWRv-K8T9jGdg.webp"
      },
      { 
        date: "Feb 14", 
        title: "This Website 🌟", 
        message: "I made this for you because you deserve to know how much you mean to me.", 
        icon: "🌟",
        image: "https://img.freepik.com/free-photo/anime-couple-being-love_23-2151103336.jpg"
      },
    ],
  },
];

const Timeline = () => {
  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="max-w-2xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-4xl text-foreground md:text-5xl">
              Memory Timeline
            </h1>
            <p className="mt-3 font-handwritten text-xl text-primary">
              Every moment that matters ✨
            </p>
          </motion.div>

          {milestones.map((yearGroup, yi) => (
            <motion.div
              key={yearGroup.year}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: yi * 0.2 }}
              className="mb-12"
            >
              <h2 className="font-serif text-2xl text-primary mb-6">
                {yearGroup.year}
              </h2>

              <div className="relative border-l-2 border-primary/20 pl-8 space-y-8">
                {yearGroup.events.map((event, ei) => {
                  const key = `${yi}-${ei}`;
                  const isOpen = expandedIndex === key;

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: yi * 0.2 + ei * 0.1 }}
                    >
                      <div
                        className="absolute -left-2 w-4 h-4 rounded-full bg-primary/60 border-2 border-background"
                        style={{ marginTop: 4 }}
                      />

                      <button
                        onClick={() =>
                          setExpandedIndex(isOpen ? null : key)
                        }
                        className="w-full text-left group"
                      >
                        <p className="text-xs text-muted-foreground font-body uppercase tracking-wider">
                          {event.date}
                        </p>
                        <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 rounded-lg bg-secondary/30 border border-primary/10 p-4">
                              
                              {/* Polaroid Image */}
                              <div
                                className="polaroid mx-auto mb-4 w-48"
                                style={
                                  {
                                    "--rotate": `${
                                      ei % 2 === 0 ? -2 : 2
                                    }deg`,
                                  } as React.CSSProperties
                                }
                              >
                                <div className="aspect-square rounded-sm overflow-hidden">
                                  <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <p className="mt-2 text-center font-handwritten text-sm text-primary-foreground/70">
                                  {event.date}
                                </p>
                              </div>

                              <p className="font-body text-sm text-muted-foreground leading-relaxed text-center italic">
                                "{event.message}"
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center font-handwritten text-lg text-muted-foreground mt-12"
          >
            More memories to be added… forever growing 🌱
          </motion.p>
        </div>
      </main>
    </div>
  );
};

export default Timeline;
