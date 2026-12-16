import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  onScrollTop: () => void;
}

export function BackToTopButton({ onScrollTop }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onScrollTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-40 glass-pill h-11 w-11 rounded-full border border-[#00F0FF]/35 text-[#00F0FF] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.65)] hover:border-[#00F0FF] hover:bg-[#00F0FF]/15 hover:shadow-[0_0_24px_rgba(0,240,255,0.35)] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
