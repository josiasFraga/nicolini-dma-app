export default function formatKgInput(value) {
  const digits = String(value).replace(/[^\d]/g, '').replace(/^0+/, '');
  const padded = digits.padStart(4, '0');
  const integerPart = padded.slice(0, -3).replace(/^0+(?=\d)/, '');
  const formatted = `${integerPart},${padded.slice(-3)}`;

  if (Number(formatted.replace(',', '.')) > 100) {
    return null;
  }

  return formatted;
}
