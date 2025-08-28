"use client";
import { useState } from "react";

export default function BollingerSettings({
  onChange,
}: {
  onChange: (opts: any) => void;
}) {
  const [inputs, setInputs] = useState({ length: 20, stdDev: 2, offset: 0 });

  const update = (field: string, value: any) => {
    const newInputs = { ...inputs, [field]: value };
    setInputs(newInputs);
    onChange(newInputs);
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="font-bold">Inputs</h2>
      <label>Length</label>
      <input
        type="number"
        value={inputs.length}
        onChange={(e) => update("length", +e.target.value)}
      />

      <label>StdDev</label>
      <input
        type="number"
        value={inputs.stdDev}
        onChange={(e) => update("stdDev", +e.target.value)}
      />

      <label>Offset</label>
      <input
        type="number"
        value={inputs.offset}
        onChange={(e) => update("offset", +e.target.value)}
      />
    </div>
  );
}
