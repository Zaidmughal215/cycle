import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-veloce-black border-t border-white/5">
      <div className="w-full px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold tracking-[0.3em] mb-6">VELOCE</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Engineering perfection since 1987. Every frame tells a story of obsession, precision, and the relentless pursuit of speed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h4 className="text-xs tracking-[0.3em] uppercase text-veloce-accent mb-6">Explore</h4>
            <div className="flex flex-col gap-4">
              {['Collection', 'About', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase() === 'collection' ? 'catalogue' : item.toLowerCase()}`}
                  className="text-sm text-white/50 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                >
                  {item}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="text-xs tracking-[0.3em] uppercase text-veloce-accent mb-6">Legal</h4>
            <div className="flex flex-col gap-4">
              {['Privacy Policy', 'Terms of Service', 'Warranty'].map((item) => (
                <span
                  key={item}
                  className="text-sm text-white/50 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h4 className="text-xs tracking-[0.3em] uppercase text-veloce-accent mb-6">Connect</h4>
            <div className="flex flex-col gap-4">
              {['Instagram', 'Twitter', 'YouTube'].map((item) => (
                <span
                  key={item}
                  className="text-sm text-white/50 hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2 group"
                >
                  {item}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-white/30 tracking-wider">
            &copy; 2024 VELOCE CYCLES. ALL RIGHTS RESERVED.
          </p>
          <p className="text-xs text-white/30 tracking-wider">
            CRAFTED WITH OBSESSION IN ITALY
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
