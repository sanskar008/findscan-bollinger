import { useEffect, useState } from "react";
import Chart from "../components/Chart";
import BollingerSettings from "../components/BollingerSettings";
import data from "../public/data/ohlcv.json";

export default function Page() {
  const [opts, setOpts] = useState({ length: 20, stdDev: 2, offset: 0 });

  return (
    <div className="p-4">
      <button
        onClick={() => {
          /* show settings modal */
        }}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Add Bollinger Bands
      </button>
      <Chart data={data as any} />
      <BollingerSettings onChange={setOpts} />
    </div>
  );
}
