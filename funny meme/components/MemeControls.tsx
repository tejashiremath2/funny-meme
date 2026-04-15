import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface MemeControlsProps {
  topText: string;
  bottomText: string;
  textColor: string;
  fontSize: number;
  onTopTextChange: (text: string) => void;
  onBottomTextChange: (text: string) => void;
  onTextColorChange: (color: string) => void;
  onFontSizeChange: (size: number) => void;
}

const colorPresets = [
  { name: "White", value: "#ffffff" },
  { name: "Black", value: "#000000" },
  { name: "Yellow", value: "#facc15" },
  { name: "Cyan", value: "#22d3ee" },
  { name: "Pink", value: "#f472b6" },
  { name: "Lime", value: "#a3e635" },
];

export function MemeControls({
  topText,
  bottomText,
  textColor,
  fontSize,
  onTopTextChange,
  onBottomTextChange,
  onTextColorChange,
  onFontSizeChange,
}: MemeControlsProps) {
  return (
    <div className="space-y-6">
      {/* Top Text */}
      <div className="space-y-2">
        <Label htmlFor="topText" className="text-violet-200 font-medium">
          Top Text
        </Label>
        <Input
          id="topText"
          value={topText}
          onChange={(e) => onTopTextChange(e.target.value)}
          placeholder="Enter top text..."
          className="bg-violet-800 border-violet-700 text-white placeholder:text-violet-400 focus:border-fuchsia-500 focus:ring-fuchsia-500"
        />
      </div>

      {/* Bottom Text */}
      <div className="space-y-2">
        <Label htmlFor="bottomText" className="text-violet-200 font-medium">
          Bottom Text
        </Label>
        <Input
          id="bottomText"
          value={bottomText}
          onChange={(e) => onBottomTextChange(e.target.value)}
          placeholder="Enter bottom text..."
          className="bg-violet-800 border-violet-700 text-white placeholder:text-violet-400 focus:border-fuchsia-500 focus:ring-fuchsia-500"
        />
      </div>

      {/* Font Size */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-violet-200 font-medium">Font Size</Label>
          <span className="text-fuchsia-400 font-bold">{fontSize}px</span>
        </div>
        <input
          type="range"
          min="16"
          max="64"
          value={fontSize}
          onChange={(e) => onFontSizeChange(Number(e.target.value))}
          className="w-full h-2 bg-violet-800 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
        />
      </div>

      {/* Text Color */}
      <div className="space-y-3">
        <Label className="text-violet-200 font-medium">Text Color</Label>
        <div className="grid grid-cols-6 gap-2">
          {colorPresets.map((color) => (
            <button
              key={color.value}
              onClick={() => onTextColorChange(color.value)}
              className={`w-10 h-10 rounded-lg border-2 transition-all ${
                textColor === color.value
                  ? "border-fuchsia-400 scale-110"
                  : "border-violet-700 hover:border-violet-500"
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
        <div className="flex items-center gap-3 mt-3">
          <Label className="text-violet-300 text-sm">Custom:</Label>
          <input
            type="color"
            value={textColor}
            onChange={(e) => onTextColorChange(e.target.value)}
            className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-2 border-violet-700"
          />
          <span className="text-violet-400 text-sm font-mono">{textColor}</span>
        </div>
      </div>
    </div>
  );
}