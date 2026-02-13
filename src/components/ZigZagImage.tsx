import React, { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface Props {
  src?: string;
  alt?: string;
  className?: string;
  placeholder?: React.ReactNode;
  showButton?: boolean;
  autoPlay?: boolean;
  onActivate?: () => void;
}

const ZigZagImage: React.FC<Props> = ({ src, alt, className, placeholder, showButton = true, autoPlay = false, onActivate }) => {
  const controls = useAnimation();
  const [animating, setAnimating] = useState(false);

  const playZigZag = async () => {
    if (animating) return;
    setAnimating(true);
    await controls.start({
      x: [0, -24, 24, -32, 32, 0],
      y: [0, -8, 8, -6, 6, 0],
      rotate: [0, -6, 6, -8, 8, 0],
      transition: { duration: 1.0, ease: "easeInOut" },
    });
    setAnimating(false);
  };

  React.useEffect(() => {
    if (autoPlay) {
      // fire after mount
      const t = setTimeout(() => {
        playZigZag();
      }, 60);
      return () => clearTimeout(t);
    }
    return;
  }, [autoPlay]);

  return (
    <motion.div
      animate={controls}
      onClick={() => {
        if (onActivate) return onActivate();
        return playZigZag();
      }}
      whileTap={{ scale: 0.98 }}
      className={`relative cursor-pointer ${className || ""}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (onActivate) return onActivate();
          return playZigZag();
        }
      }}
      aria-label="Animate image"
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        placeholder || <div className="h-full w-full" />
      )}

      {showButton && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            playZigZag();
          }}
          aria-label="Shake image"
          className="absolute bottom-2 right-2 z-10 inline-flex items-center justify-center rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus:outline-none"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  );
};

export default ZigZagImage;
