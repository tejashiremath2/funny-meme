import { motion } from "framer-motion";
import { X } from "lucide-react";
import { MemeTemplate } from "../types/meme";

interface TemplateGalleryProps {
  templates: MemeTemplate[];
  selectedId: string;
  onSelect: (template: MemeTemplate) => void;
  onClose: () => void;
}

export function TemplateGallery({
  templates,
  selectedId,
  onSelect,
  onClose,
}: TemplateGalleryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-violet-900 border-b border-violet-800 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">Choose a Template</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-violet-800 text-violet-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {templates.map((template, index) => (
            <motion.button
              key={template.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelect(template)}
              className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                selectedId === template.id
                  ? "border-fuchsia-400 ring-2 ring-fuchsia-400/50"
                  : "border-violet-700 hover:border-violet-500"
              }`}
            >
              <img
                src={template.imageUrl}
                alt={template.name}
                className="w-full h-32 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2">
                <p className="text-white text-xs font-medium truncate">
                  {template.name}
                </p>
              </div>
              {selectedId === template.id && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-fuchsia-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}