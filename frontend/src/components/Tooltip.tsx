import { useState} from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TooltipProps {
  content: string;
  children: ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  const [show, setShow] = useState(false);

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      <AnimatePresence>
        {show && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-md bg-text-primary text-white text-2xs leading-relaxed w-max max-w-[220px] text-center z-50 shadow-elevated pointer-events-none"
          >
            {content}
            <span className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-text-primary rotate-45 -mt-1" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}