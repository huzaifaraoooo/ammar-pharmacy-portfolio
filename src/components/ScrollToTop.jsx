import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Magnet from './reactbits/Magnet';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="scroll-top"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Magnet padding={28} magnetStrength={4} maxOffset={6}>
            <button
              type="button"
              className="scroll-top__btn"
              onClick={scrollTop}
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={20} aria-hidden="true" />
            </button>
          </Magnet>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
