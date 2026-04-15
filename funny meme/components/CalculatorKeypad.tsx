import { motion } from "framer-motion";
import { Delete } from "lucide-react";

interface CalculatorKeypadProps {
  onNumber: (num: string) => void;
  onOperator: (operator: string) => void;
  onEquals: () => void;
  onClear: () => void;
  onClearEntry: () => void;
  onToggleSign: () => void;
  onPercent: () => void;
  onDecimal: () => void;
  onBackspace: () => void;
}

interface ButtonProps {
  label: string | React.ReactNode;
  onClick: () => void;
  variant?: "number" | "operator" | "function" | "equals";
  className?: string;
}

function Button({ label, onClick, variant = "number", className = "" }: ButtonProps) {
  const baseStyles = "font-semibold text-xl rounded-2xl transition-all duration-150 active:scale-95";
  
  const variantStyles = {
    number: "bg-slate-700 text-white hover:bg-slate-600 active:bg-slate-500",
    operator: "bg-amber-500 text-white hover:bg-amber-400 active:bg-amber-600",
    function: "bg-slate-600 text-slate-300 hover:bg-slate-500 hover:text-white active:bg-slate-400",
    equals: "bg-emerald-500 text-white hover:bg-emerald-400 active:bg-emerald-600",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className} h-16`}
    >
      {label}
    </motion.button>
  );
}

export function CalculatorKeypad({
  onNumber,
  onOperator,
  onEquals,
  onClear,
  onClearEntry,
  onToggleSign,
  onPercent,
  onDecimal,
  onBackspace,
}: CalculatorKeypadProps) {
  return (
    <div className="p-4 pt-2 bg-slate-800">
      {/* Top row - function keys */}
      <div className="grid grid-cols-4 gap-3 mb-3">
        <Button label="AC" onClick={onClear} variant="function" />
        <Button label="CE" onClick={onClearEntry} variant="function" />
        <Button label={<Delete className="w-5 h-5 mx-auto" />} onClick={onBackspace} variant="function" />
        <Button label="÷" onClick={() => onOperator("/")} variant="operator" />
      </div>

      {/* Number pad */}
      <div className="grid grid-cols-4 gap-3">
        <Button label="7" onClick={() => onNumber("7")} variant="number" />
        <Button label="8" onClick={() => onNumber("8")} variant="number" />
        <Button label="9" onClick={() => onNumber("9")} variant="number" />
        <Button label="×" onClick={() => onOperator("*")} variant="operator" />

        <Button label="4" onClick={() => onNumber("4")} variant="number" />
        <Button label="5" onClick={() => onNumber("5")} variant="number" />
        <Button label="6" onClick={() => onNumber("6")} variant="number" />
        <Button label="−" onClick={() => onOperator("-")} variant="operator" />

        <Button label="1" onClick={() => onNumber("1")} variant="number" />
        <Button label="2" onClick={() => onNumber("2")} variant="number" />
        <Button label="3" onClick={() => onNumber("3")} variant="number" />
        <Button label="+" onClick={() => onOperator("+")} variant="operator" />

        <Button label="±" onClick={onToggleSign} variant="number" />
        <Button label="0" onClick={() => onNumber("0")} variant="number" />
        <Button label="." onClick={onDecimal} variant="number" />
        <Button label="=" onClick={onEquals} variant="equals" />
      </div>
    </div>
  );
}