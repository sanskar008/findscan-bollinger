import { OHLCV } from "../types";

export interface BollingerOptions {
  length: number;
  stdDev: number;
  offset: number;
}

export function computeBollingerBands(
  data: OHLCV[],
  { length, stdDev, offset }: BollingerOptions
) {
  const results: { basis: number; upper: number; lower: number }[] = [];

  for (let i = 0; i < data.length; i++) {
    if (i + 1 < length) {
      results.push({ basis: NaN, upper: NaN, lower: NaN });
      continue;
    }
    const slice = data.slice(i + 1 - length, i + 1).map((d) => d.close);
    const mean = slice.reduce((a, b) => a + b, 0) / length;
    const variance = slice.reduce((a, b) => a + (b - mean) ** 2, 0) / length;
    const stdev = Math.sqrt(variance);

    results.push({
      basis: mean,
      upper: mean + stdDev * stdev,
      lower: mean - stdDev * stdev,
    });
  }

  // apply offset
  if (offset !== 0) {
    const shifted = Array(results.length).fill({
      basis: NaN,
      upper: NaN,
      lower: NaN,
    });
    results.forEach((r, i) => {
      const j = i + offset;
      if (j >= 0 && j < results.length) shifted[j] = r;
    });
    return shifted;
  }

  return results;
}
