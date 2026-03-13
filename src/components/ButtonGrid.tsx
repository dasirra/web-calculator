"use client";

import React from "react";

interface ButtonGridProps {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onEquals: () => void;
  onClear: () => void;
  onDecimal: () => void;
  onPercent: () => void;
  onToggleSign: () => void;
}

export default function ButtonGrid({
  onDigit,
  onOperator,
  onEquals,
  onClear,
  onDecimal,
  onPercent,
  onToggleSign,
}: ButtonGridProps) {
  const base = "h-16 w-16 rounded-full text-2xl font-medium cursor-pointer transition";
  const num = `${base} bg-gray-700 hover:bg-gray-600 text-white`;
  const op = `${base} bg-orange-500 hover:bg-orange-400 text-white`;
  const fn = `${base} bg-gray-500 hover:bg-gray-400 text-black`;

  return (
    <div className="grid grid-cols-4 gap-3">
      {/* Row 1 */}
      <button className={fn} onClick={onClear}>C</button>
      <button className={fn} onClick={onToggleSign}>+/−</button>
      <button className={fn} onClick={onPercent}>%</button>
      <button className={op} onClick={() => onOperator("÷")}>÷</button>

      {/* Row 2 */}
      <button className={num} onClick={() => onDigit("7")}>7</button>
      <button className={num} onClick={() => onDigit("8")}>8</button>
      <button className={num} onClick={() => onDigit("9")}>9</button>
      <button className={op} onClick={() => onOperator("×")}>×</button>

      {/* Row 3 */}
      <button className={num} onClick={() => onDigit("4")}>4</button>
      <button className={num} onClick={() => onDigit("5")}>5</button>
      <button className={num} onClick={() => onDigit("6")}>6</button>
      <button className={op} onClick={() => onOperator("-")}>−</button>

      {/* Row 4 */}
      <button className={num} onClick={() => onDigit("1")}>1</button>
      <button className={num} onClick={() => onDigit("2")}>2</button>
      <button className={num} onClick={() => onDigit("3")}>3</button>
      <button className={op} onClick={() => onOperator("+")}>+</button>

      {/* Row 5 */}
      <button
        className={`${num} col-span-2 w-auto text-left pl-7`}
        onClick={() => onDigit("0")}
      >
        0
      </button>
      <button className={num} onClick={onDecimal}>.</button>
      <button className={op} onClick={onEquals}>=</button>
    </div>
  );
}
