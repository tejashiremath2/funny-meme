import { Operator } from "../types/calculator";

export function calculate(a: number, b: number, operator: Operator): number {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : 0;
    default:
      return b;
  }
}

export function formatNumber(num: number): string {
  if (Number.isInteger(num)) {
    return num.toLocaleString("en-US");
  }
  
  const rounded = Math.round(num * 100000) / 100000;
  return rounded.toLocaleString("en-US", {
    maximumFractionDigits: 10,
  });
}