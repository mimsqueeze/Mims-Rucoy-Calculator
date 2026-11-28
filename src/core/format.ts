const INT_FORMATTER = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

const FIXED_0_FORMATTER = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const FIXED_1_FORMATTER = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** Matches Java's (int) cast: truncates toward zero. */
export function toJavaInt(value: number): number {
  const t = Math.trunc(value);
  return Object.is(t, -0) ? 0 : t;
}

/** Matches Java's String.format("%,d", n) */
export function formatCommaInt(value: number | bigint): string {
  if (typeof value === 'bigint') {
    return INT_FORMATTER.format(value);
  }
  return INT_FORMATTER.format(toJavaInt(value));
}

/** Matches Java's String.format("%,.0f", x) */
export function formatCommaFixed0(value: number): string {
  const normalized = Object.is(value, -0) ? 0 : value;
  return FIXED_0_FORMATTER.format(normalized);
}

/** Matches Java's String.format("%,.1f", x) */
export function formatCommaFixed1(value: number): string {
  const normalized = Object.is(value, -0) ? 0 : value;
  return FIXED_1_FORMATTER.format(normalized);
}

/** Matches Java's Double.toString(x) for rounded 2-decimal numbers like 100.0, 100.2, 100.25 */
export function formatJavaDouble(value: number): string {
  const normalized = Object.is(value, -0) ? 0 : value;
  return Number.isInteger(normalized) ? normalized.toFixed(1) : String(normalized);
}

/** Matches Java's (int)time / 60 and (int)time % 60 */
export function splitMinSec(timeSeconds: number): { minutes: number; seconds: number } {
  const totalSec = toJavaInt(timeSeconds);
  const minutes = toJavaInt(totalSec / 60);
  const seconds = totalSec % 60;
  return { minutes, seconds };
}
