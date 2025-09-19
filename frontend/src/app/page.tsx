"use client";

import DefectChart from "@/components/DefectChart";
import RollMap from "@/components/RollMap";
import { useState } from "react";

export default function Page() {
  const [selectedType, setSelectedType] = useState<string | undefined>();

  return (
    <div className="p-8 space-y-8">
      <DefectChart rollId="roll-1" />
      <RollMap highlightType={selectedType} />
    </div>
  );
}