import { motion } from 'motion/react';
import { WHATSAPP_URL } from '../constants/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsAppButton() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50"
    >
      <div className="relative flex items-center justify-center">
        {/* Discreto efeito de pulso ao redor do botão */}
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.42], opacity: [0.45, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com Manuela pelo WhatsApp"
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-4px_rgba(0,0,0,0.55)] ring-2 ring-white/85 transition-colors duration-150 hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C242]"
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg border border-[#F5C242]/40 bg-[#071B36] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 md:block">
            Falar com Manuela
          </span>
        </motion.a>
      </div>
    </motion.div>
  );
}
