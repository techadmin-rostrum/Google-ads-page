import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={fadeUp} className="inline-block">
      {children}
    </motion.div>
  );
}
