import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image, Plus, X, Trash2 } from "lucide-react";
import ZigZagImage from "@/components/ZigZagImage";
import Navigation from "@/components/Navigation";
import StarryBackground from "@/components/StarryBackground";
import MusicPlayer from "@/components/MusicPlayer";

interface Memory {
  id: number;
  type: string;
  title: string;
  description: string;
  date: string;
  category: string;
  imageUrl?: string;
}

const categories = [
  "All",
  "General 💕",
  "Cute 💖",
  "Funny 😂",
  "Celebrations 🎉",
  "Adventures 🌍",
];

const Memories = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [memories, setMemories] = useState<Memory[]>([]);

  const [form, setForm] = useState<Memory>({
    id: 0,
    type: "Daily Note",
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    category: "General 💕",
    imageUrl: "",
  });

  useEffect(() => {
    const raw = localStorage.getItem("memories");
    if (raw) setMemories(JSON.parse(raw));
  }, []);

  const saveMemory = () => {
    if (!form.title.trim()) return;

    const newMemory = { ...form, id: Date.now() };
    const updated = [newMemory, ...memories];

    setMemories(updated);
    localStorage.setItem("memories", JSON.stringify(updated));

    setModalOpen(false);
    setForm({
      ...form,
      title: "",
      description: "",
      imageUrl: "",
    });
  };

  const deleteMemory = (id: number) => {
    if (!window.confirm("Delete this memory?")) return;

    const updated = memories.filter((m) => m.id !== id);
    setMemories(updated);
    localStorage.setItem("memories", JSON.stringify(updated));
  };

  const filtered =
    activeCategory === "All"
      ? memories
      : memories.filter((m) => m.category === activeCategory);

  return (
    <div className="relative min-h-screen bg-[#070b1a] text-white">
      <StarryBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10 md:ml-56">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h1 className="text-center text-4xl font-serif mb-10">
            Memories
          </h1>

          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  activeCategory === cat
                    ? "bg-pink-500/20 border border-pink-400 text-pink-300"
                    : "bg-white/5 border border-transparent hover:border-pink-400/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Memory Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((memory, i) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-[#0f172a] rounded-xl overflow-hidden border border-white/10 shadow-lg"
              >
                <div className="aspect-[4/3] bg-white/5 flex items-center justify-center relative">
                  {memory.imageUrl ? (
                    <ZigZagImage
                      src={memory.imageUrl}
                      alt={memory.title}
                    />
                  ) : (
                    <Image className="w-12 h-12 text-white/20" />
                  )}

                  <button
                    onClick={() => deleteMemory(memory.id)}
                    className="absolute top-2 right-2 bg-black/60 hover:bg-red-500 transition p-2 rounded-full"
                  >
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="p-4 text-center">
                  <h3 className="font-semibold">{memory.title}</h3>
                  <p className="text-sm text-white/60 mt-1">
                    {memory.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Floating Button */}
      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-8 right-8 flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-pink-400 px-5 py-3 text-white shadow-2xl"
      >
        <Plus className="w-4 h-4" />
        New Memory
      </button>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-gradient-to-br from-[#0b132b] to-[#0f172a] p-8 rounded-2xl w-[95%] max-w-lg border border-white/10 shadow-2xl relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white"
              >
                <X />
              </button>

              <h2 className="text-2xl font-semibold mb-6">
                ✨ New Memory
              </h2>

              {/* Type */}
              <label className="text-sm text-white/60">Type</label>
              <select
                className="w-full mt-1 mb-4 p-2 bg-[#1e293b] text-white rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400"
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
              >
                <option className="bg-[#1e293b] text-white">
                  Daily Note
                </option>
                <option className="bg-[#1e293b] text-white">
                  Memory
                </option>
              </select>

              {/* Title */}
              <input
                placeholder="Title (e.g., The day we met)"
                className="w-full p-2 mb-4 bg-[#1e293b] text-white rounded-lg border border-white/20 focus:ring-2 focus:ring-pink-400"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              {/* Description */}
              <textarea
                placeholder="Write your heart out..."
                rows={4}
                className="w-full p-2 mb-4 bg-[#1e293b] text-white rounded-lg border border-white/20 focus:ring-2 focus:ring-pink-400"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              {/* Date + Category */}
              <div className="flex gap-3 mb-4">
                <input
                  type="date"
                  className="flex-1 p-2 bg-[#1e293b] text-white rounded-lg border border-white/20 focus:ring-2 focus:ring-pink-400"
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                />

                <select
                  className="flex-1 p-2 bg-[#1e293b] text-white rounded-lg border border-white/20 focus:ring-2 focus:ring-pink-400"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  {categories.slice(1).map((cat) => (
                    <option
                      key={cat}
                      value={cat}
                      className="bg-[#1e293b] text-white"
                    >
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Image URL */}
              <input
                placeholder="Image URL (optional)"
                className="w-full p-2 mb-6 bg-[#1e293b] text-white rounded-lg border border-white/20 focus:ring-2 focus:ring-pink-400"
                value={form.imageUrl}
                onChange={(e) =>
                  setForm({ ...form, imageUrl: e.target.value })
                }
              />

              <button
                onClick={saveMemory}
                className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-pink-400 text-white font-semibold shadow-lg hover:brightness-110 transition"
              >
                Save to Universe
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Memories;
