"use client";

import { useDefects } from "@/context/DefectsContext";
import { Stage, Layer, Circle } from "react-konva";

type RollMapProps = {
  width?: number;
  height?: number;
  highlightType?: string;
};

export default function RollMap({ width = 600, height = 400, highlightType }: RollMapProps) {
  const { defects, loading } = useDefects();

  if (loading) return <p>Loading defects...</p>;
  if (!defects.length) return <p>No defects to display.</p>;

  return (
    <Stage width={width} height={height} className="border border-gray-300">
  <Layer>
    {defects.map((defect, idx) => {
      const positions = Array.from({ length: defect.count }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
      }));

      return positions.map((pos, i) => (
        <Circle
          key={`${idx}-${i}`}
          x={pos.x}
          y={pos.y}
          radius={highlightType === defect.type ? 8 : 5}
          fill={highlightType === defect.type ? "red" : "blue"}
          stroke="black"
          strokeWidth={1}
        />
      ));
    })}
  </Layer>
</Stage>
  );
}