"use client";
import { useEffect, useRef } from "react";
import { init, registerIndicator, KLineData } from "klinecharts";
import { computeBollingerBands } from "../lib/indicators/bollinger";
import { OHLCV } from "../lib/types";

export default function Chart({ data }: { data: OHLCV[] }) {
  const chart = useRef<any>(null);

  useEffect(() => {
    registerIndicator({
      name: "BOLL",
      shortName: "BB",
      calc: (kLineDataList: KLineData[], options: any) => {
        // Provide default values for options
        const { length = 20, stdDev = 2, offset = 0 } = options || {};
        // Map KLineData to OHLCV if needed (add 'time' property if missing)
        const ohlcvList: OHLCV[] = kLineDataList.map((item: any) => ({
          time: item.timestamp || item.time || 0,
          open: item.open,
          high: item.high,
          low: item.low,
          close: item.close,
          volume: item.volume,
        }));
        const bands = computeBollingerBands(ohlcvList, {
          length,
          stdDev,
          offset,
        });
        // Return as [basis, upper, lower]
        return bands.map((b) => [b.basis, b.upper, b.lower]);
      },
      // Remove 'plots' property if not supported by klinecharts version
      // If needed, add plots via a separate API or config
    });

    chart.current = init("chart");
    chart.current.applyNewData(data);
  }, [data]);

  return <div id="chart" className="w-full h-[600px]" />;
}
