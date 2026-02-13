import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export interface Memory {
  id: number;
  type: string;
  title?: string;
  description?: string;
  date: string; // yyyy-mm-dd
  category?: string;
  imageUrl?: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (m: Memory) => void;
  initial?: Partial<Memory> | null;
}

const types = ["Daily Note", "Memory", "Letter", "Milestone"];
const categories = ["General", "Cute 💖", "Funny 😂", "Celebrations 🎉", "Adventures 🌍"];

const MemoryModal: React.FC<Props> = ({ open, onClose, onSave, initial = null }) => {
  const { toast } = useToast();
  const [type, setType] = useState(types[0]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (open) {
      const today = new Date().toISOString().slice(0, 10);
      setDate(today);
    }

    // when initial data provided, populate fields
    if (initial && open) {
      if (initial.type) setType(initial.type);
      if (initial.title) setTitle(initial.title);
      if (initial.description) setDescription(initial.description);
      if (initial.date) setDate(initial.date);
      if (initial.category) setCategory(initial.category);
      if (initial.imageUrl) setImageUrl(initial.imageUrl);
    }
  }, [open, initial]);

  if (!open) return null;

  const handleSave = () => {
    const memory: Memory = {
      id: Date.now(),
      type,
      title: title || undefined,
      description: description || undefined,
      date: date || new Date().toISOString().slice(0, 10),
      category,
      imageUrl: imageUrl || undefined,
    };

    onSave(memory);
    toast({ title: "Saved!", description: "Your memory was added to the universe." });
    // reset form
    setTitle("");
    setDescription("");
    setImageUrl("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative z-10 w-[92vw] max-w-lg rounded-2xl bg-card p-6 shadow-2xl border border-muted/40"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-serif text-foreground">✨ New Memory</h3>
          <button onClick={onClose} aria-label="close" className="text-foreground/70 hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <label className="block text-xs text-muted-foreground">Type</label>
          <select aria-label="Type" value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-md bg-muted/20 p-2">
            {types.map((t) => (
              <option value={t} key={t}>
                {t}
              </option>
            ))}
          </select>

          <input
            placeholder="Title (e.g., The day we met)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md bg-muted/20 p-2 text-sm"
          />

          <textarea
            placeholder="Write your heart out..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full min-h-[110px] rounded-md bg-muted/20 p-3 text-sm"
          />

          <div className="flex gap-3">
            <input aria-label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-md bg-muted/20 p-2" />

            <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md bg-muted/20 p-2">
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <input
            placeholder="Image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full rounded-md bg-muted/20 p-2 text-sm"
          />

          <div className="flex justify-end pt-3">
            <button onClick={handleSave} className="rounded-full bg-gradient-to-b from-pink-500 to-pink-400 px-5 py-2 text-white shadow-lg">
              Save to Universe
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MemoryModal;
