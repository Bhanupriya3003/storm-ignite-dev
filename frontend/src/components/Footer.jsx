import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_LINKS = [
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Terms of Use', route: '/terms' },
];

const LINK_ICONS = {
  'Privacy Policy': 'Shield',
  'Terms of Use': 'FileText',
};

export default function Footer({ footer_links }) {
  const links = Array.isArray(footer_links) && footer_links.length > 0 ? footer_links : DEFAULT_LINKS;
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-40 w-full h-12 bg-white/5 backdrop-blur-md border-t border-white/10"
      aria-label="Site footer"
    >
      <div className="max-w-screen-xl mx-auto h-full px-8 grid grid-cols-4 items-center">
        <div className="col-span-2 flex items-center justify-start">
          <p className="font-inter text-xs font-light tracking-widest text-white/40 uppercase select-none">
            &copy; {year} insulin-scanner-works. All rights reserved.
          </p>
        </div>

        <div className="col-span-2 flex items-center justify-end gap-6">
          {links.map((link) => {
            const iconName = LINK_ICONS[link.label] || 'HelpCircle';
            const IconComponent = Icons?.[iconName] || Icons.HelpCircle;
            return (
              <motion.a
                key={link.label}
                href={link.route}
                whileHover={{ opacity: 1 }}
                className="group flex items-center gap-1.5 font-inter text-xs font-light tracking-wide text-white/35 hover:text-white/70 transition-colors duration-300 ease-out cursor-pointer"
                aria-label={link.label}
              >
                <IconComponent
                  size={13}
                  strokeWidth={1.5}
                  className="text-white/30 group-hover:text-white/60 transition-colors duration-300"
                />
                <span>{link.label}</span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </motion.footer>
  );
}
