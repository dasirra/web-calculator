"use client";

import useCalculator from "@/hooks/useCalculator";
import Display from "@/components/Display";
import ButtonGrid from "@/components/ButtonGrid";

export default function Home() {
  const {
    display,
    handleDigit,
    handleOperator,
    handleEquals,
    handleClear,
    handleDecimal,
    handlePercent,
    handleToggleSign,
  } = useCalculator();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-xs mx-auto">
        <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          <Display value={display} />
          <div className="p-4 bg-gray-800">
            <ButtonGrid
              onDigit={handleDigit}
              onOperator={handleOperator}
              onEquals={handleEquals}
              onClear={handleClear}
              onDecimal={handleDecimal}
              onPercent={handlePercent}
              onToggleSign={handleToggleSign}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
