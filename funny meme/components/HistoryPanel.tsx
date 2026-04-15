import { motion, AnimatePresence } from "framer-motion";
import { HistoryItem } from "../types/calculator";
import { X } from "lucide-react";

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClose: () => void;
  onClear: () => void;
}

export function HistoryPanel({ history, onSelect, onClose, onClear }: HistoryPanelProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="mt-4 bg-slate-800 rounded-2xl overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-white font-semibold">History</h2>
          <div className="flex gap-2">
            {history.length > 0 && (
              <button
                onClick={onClear}
                className="text-xs text-slate-400 hover:text-red-400 transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* History list */}
        <div className="max-h-64 overflow-y-auto">
          {history.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              <p className="text-sm">No calculations yet</p>
            </div>
          ) : (
            <ul>
              {history.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onSelect(item)}
                  className="p-4 border-b border-slate-700/50 hover:bg-slate-700/50 cursor-pointer transition-colors group"
                >
                  <p className="text-slate-400 text-sm group-hover:text-slate-300">
                    {item.expression}
                  </p>
                  <p className="text-white font-semibold text-lg">
                    = {item.result}
                  </p>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}