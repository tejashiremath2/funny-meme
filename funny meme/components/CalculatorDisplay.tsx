import { motion, AnimatePresence } from "framer-motion";

interface CalculatorDisplayProps {
  value: string;
  operator: string | null;
  previousValue: string | null;
}

export function CalculatorDisplay({ value, operator, previousValue }: CalculatorDisplayProps) {
  const operatorSymbols: Record<string, string> = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷",
  };

  const fontSize = value.length > 12 ? "text-3xl" : value.length > 9 ? "text-4xl" : "text-5xl";

  return (
    <div className="bg-slate-900 p-6 pb-4">
      {/* Previous operation hint */}
      <AnimatePresence mode="wait">
        {previousValue && operator && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-slate-500 text-right text-lg mb-2 h-7 font-medium"
          >
            {previousValue} {operatorSymbols[operator]}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main display */}
      <div className="h-16 flex items-center justify-end">
        <AnimatePresence mode="wait">
          <motion.div
            key={value}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className={`font-bold text-white ${fontSize} tabular-nums tracking-tight`}
          >
            {value}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}