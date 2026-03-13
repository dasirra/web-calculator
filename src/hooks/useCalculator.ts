import { useState } from 'react';

type Operator = '+' | '-' | '×' | '÷' | null;

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: Operator;
  waitingForOperand: boolean;
  resetDisplay: boolean;
}

const MAX_DISPLAY_LENGTH = 12;

function formatDisplay(value: number): string {
  const str = String(value);
  if (str.length <= MAX_DISPLAY_LENGTH) {
    return str;
  }

  // Try toFixed, trimming trailing zeros
  const fixed = value.toFixed(MAX_DISPLAY_LENGTH - 2);
  if (fixed.length <= MAX_DISPLAY_LENGTH) {
    return parseFloat(fixed).toString();
  }

  // Fall back to exponential notation
  const exp = value.toExponential(MAX_DISPLAY_LENGTH - 6);
  return exp.length <= MAX_DISPLAY_LENGTH ? exp : value.toExponential(2);
}

function calculate(left: number, right: number, op: Operator): number | string {
  switch (op) {
    case '+': return left + right;
    case '-': return left - right;
    case '×': return left * right;
    case '÷':
      if (right === 0) return 'Error';
      return left / right;
    default: return right;
  }
}

function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operation: null,
    waitingForOperand: false,
    resetDisplay: false,
  });

  const handleDigit = (digit: string) => {
    setState((prev) => {
      if (prev.display === 'Error') {
        return { ...prev, display: digit, previousValue: null, operation: null, waitingForOperand: false, resetDisplay: false };
      }

      if (prev.waitingForOperand || prev.resetDisplay) {
        return { ...prev, display: digit === '0' ? '0' : digit, waitingForOperand: false, resetDisplay: false };
      }

      if (prev.display === '0' && digit === '0') {
        return prev;
      }

      const newDisplay = prev.display === '0' ? digit : prev.display + digit;

      if (newDisplay.replace(/[^0-9]/g, '').length > MAX_DISPLAY_LENGTH) {
        return prev;
      }

      return { ...prev, display: newDisplay };
    });
  };

  const handleDecimal = () => {
    setState((prev) => {
      if (prev.display === 'Error') {
        return { ...prev, display: '0.', previousValue: null, operation: null, waitingForOperand: false, resetDisplay: false };
      }

      if (prev.waitingForOperand || prev.resetDisplay) {
        return { ...prev, display: '0.', waitingForOperand: false, resetDisplay: false };
      }

      if (prev.display.includes('.')) {
        return prev;
      }

      return { ...prev, display: prev.display + '.' };
    });
  };

  const handleOperator = (nextOp: string) => {
    setState((prev) => {
      if (prev.display === 'Error') {
        return prev;
      }

      const currentValue = parseFloat(prev.display);
      const op = nextOp as Operator;

      // If we already have an operation and aren't waiting, calculate the chained result
      if (prev.previousValue !== null && prev.operation && !prev.waitingForOperand) {
        const result = calculate(prev.previousValue, currentValue, prev.operation);
        if (typeof result === 'string') {
          return { display: result, previousValue: null, operation: null, waitingForOperand: false, resetDisplay: false };
        }
        const displayStr = formatDisplay(result);
        return { display: displayStr, previousValue: result, operation: op, waitingForOperand: true, resetDisplay: false };
      }

      // If waiting for operand, just switch the operator
      if (prev.waitingForOperand) {
        return { ...prev, operation: op };
      }

      return { ...prev, previousValue: currentValue, operation: op, waitingForOperand: true, resetDisplay: false };
    });
  };

  const handleEquals = () => {
    setState((prev) => {
      if (prev.display === 'Error') {
        return prev;
      }

      if (prev.previousValue === null || !prev.operation) {
        return { ...prev, resetDisplay: true };
      }

      const currentValue = parseFloat(prev.display);
      const result = calculate(prev.previousValue, currentValue, prev.operation);

      if (typeof result === 'string') {
        return { display: result, previousValue: null, operation: null, waitingForOperand: false, resetDisplay: false };
      }

      const displayStr = formatDisplay(result);
      return { display: displayStr, previousValue: null, operation: null, waitingForOperand: false, resetDisplay: true };
    });
  };

  const handleClear = () => {
    setState({
      display: '0',
      previousValue: null,
      operation: null,
      waitingForOperand: false,
      resetDisplay: false,
    });
  };

  const handlePercent = () => {
    setState((prev) => {
      if (prev.display === 'Error') return prev;
      const value = parseFloat(prev.display) / 100;
      return { ...prev, display: formatDisplay(value), resetDisplay: true };
    });
  };

  const handleToggleSign = () => {
    setState((prev) => {
      if (prev.display === 'Error' || prev.display === '0') return prev;
      const toggled = prev.display.startsWith('-') ? prev.display.slice(1) : '-' + prev.display;
      return { ...prev, display: toggled };
    });
  };

  return {
    display: state.display,
    handleDigit,
    handleOperator,
    handleEquals,
    handleClear,
    handleDecimal,
    handlePercent,
    handleToggleSign,
  };
}

export default useCalculator;
