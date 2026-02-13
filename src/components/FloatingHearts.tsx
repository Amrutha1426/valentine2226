import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; duration: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      duration: Math.random() * 6 + 4,
      delay: Math.random() * 8,
      size: Math.random() * 16 + 10,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 animate-float-up"
          style={{
            left: `${heart.x}%`,
            "--duration": `${heart.duration}s`,
            "--delay": `${heart.delay}s`,
          } as React.CSSProperties}
        >
          <Heart
            className="text-primary/20"
            style={{ width: heart.size, height: heart.size }}
            fill="currentColor"
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
