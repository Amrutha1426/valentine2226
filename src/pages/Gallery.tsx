import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Image } from "lucide-react";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

const categories = ["All", "Cute 💖", "Funny 😂", "Celebrations 🎉", "Adventures 🌍"];

const photos = [
  {
    id: 1,
    category: "Cute 💖",
    caption: "The day you made me laugh nonstop",
    imageUrl: "https://unemployed-scarlet-kqmtqy6ep8.edgeone.app/WhatsApp%20Image%202026-02-13%20at%2011.43.25%20PM.jpeg",
  },
  {
    id: 2,
    category: "Cute 💖",
    caption: "My favorite smile in the world",
    imageUrl: "https://wily-maroon-zq5xfsy2mo.edgeone.app/WhatsApp%20Image%202026-01-25%20at%203.12.13%20PM.jpeg",
  },
  {
    id: 3,
    category: "Funny 😂",
    caption: "The best trip we ever took",
    imageUrl: "https://ok-gray-w1ggokpcum.edgeone.app/WhatsApp%20Image%202026-02-13%20at%2011.43.24%20PM%20(1).jpeg",
  },
  {
    id: 4,
    category: "Funny 😂",
    caption: "The face that makes everything better",
    imageUrl: "https://dear-green-qyt3ofmkq7.edgeone.app/WhatsApp%20Image%202026-02-14%20at%2012.07.40%20AM.jpeg"
  },
    {
    id: 5,
    category: "Celebrations 🎉",
    caption: "Our first celebration together",
    imageUrl: "https://crooked-silver-mdr0iw9udp.edgeone.app/WhatsApp%20Image%202026-02-13%20at%2011.43.08%20PM.jpeg",
  },
  {
    id: 6,
    category: "Celebrations 🎉",
    caption: "A day we'll never fhttpsorget",
    imageUrl: "https://neat-rose-jpzxrzlith.edgeone.app/WhatsApp%20Image%202026-02-13%20at%2011.43.18%20PM.jpeg",
  },
  {
    id: 7,
    category: "Adventures 🌍",
    caption: "Exploring the world with you",
    imageUrl: "https://working-lavender-fq2tiwdjnb.edgeone.app/WhatsApp%20Image%202026-02-13%20at%2011.43.12%20PM.jpeg",
  },
  {
    id: 8,
    category: "Cute 💖",
    caption: "My favorite human, always",
    imageUrl: "https://various-scarlet-dv25xocaqz.edgeone.app/WhatsApp%20Image%202026-02-14%20at%2012.28.24%20AM.jpeg",
  },
  {
    id: 9,
    category: "Adventures 🌍",
    caption: "When we couldn't stop being silly",
    imageUrl: "https://appropriate-bronze-bwfqq3rsyg.edgeone.app/WhatsApp%20Image%202026-02-14%20at%2012.02.18%20AM%20(1).jpeg",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-serif text-4xl text-foreground md:text-5xl">Memory Gallery</h1>
            <p className="mt-3 font-handwritten text-xl text-primary">Every picture tells our story 📸</p>
          </motion.div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-body transition-all ${
                  activeCategory === cat
                    ? "bg-primary/20 text-primary border border-primary/40"
                    : "bg-secondary/30 text-muted-foreground border border-transparent hover:border-primary/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="polaroid mx-auto w-full max-w-[260px]"
                style={{ "--rotate": `${(i % 3 - 1) * 2}deg` } as React.CSSProperties}
              >
                <div className="aspect-square bg-muted/30 flex items-center justify-center rounded-sm overflow-hidden">
                  {photo.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo.imageUrl} alt={photo.caption} className="h-full w-full object-cover" />
                  ) : (
                    <Image className="h-10 w-10 text-primary/20" />
                  )}
                </div>
                <p className="mt-3 text-center font-handwritten text-sm text-primary-foreground/80">
                  "{photo.caption}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      {/* memories are added from the Memories page */}
    </div>
  );
};

export default Gallery;