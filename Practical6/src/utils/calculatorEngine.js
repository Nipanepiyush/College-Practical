// Formats a numeric string with thousands commas while preserving typed decimals
export function formatDisplayNumber(value) {
  if (value === 'Error') return 'Error';
  if (value === '' || value === '-') return value || '0';

  const str = String(value);
  const [integerPart, decimalPart] = str.split('.');
  const isNegative = integerPart.startsWith('-');
  const digits = isNegative ? integerPart.slice(1) : integerPart;

  const formattedInt = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const signedInt = isNegative ? `-${formattedInt}` : formattedInt;

  if (decimalPart !== undefined) {
    return `${signedInt}.${decimalPart}`;
  }
  return signedInt;
}

// Performs binary arithmetic safely and cleans floating-point rounding noise
export function calculateBinary(leftStr, operator, rightStr) {
  const a = parseFloat(leftStr);
  const b = parseFloat(rightStr);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return '0';
  }

  let result;
  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '×':
      result = a * b;
      break;
    case '÷':
      if (b === 0) return 'Error';
      result = a / b;
      break;
    default:
      result = b;
  }

  if (!Number.isFinite(result)) {
    return 'Error';
  }

  // Strip IEEE-754 trailing precision artifacts like 0.1 + 0.2 = 0.30000000000000004
  return String(parseFloat(result.toFixed(10)));
}
