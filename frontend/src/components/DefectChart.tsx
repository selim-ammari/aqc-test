"use client";

import { useEffect } from "react";
import { useDefects } from "@/context/DefectsContext";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type DefectChartProps = {
  rollId: string;
};

export default function DefectChart({ rollId }: DefectChartProps) {
  const { defects, loading, fetchDefects, setHighlightType, highlightType } = useDefects();

  useEffect(() => {
    fetchDefects(rollId);
  }, [rollId]);

  if (loading) return <p>Loading defects...</p>;
  if (!defects.length) return <p>No defects found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {defects.map((defect) => (
          <div
            key={defect.type}
            className="cursor-pointer"
            onClick={() => setHighlightType(highlightType === defect.type ? null : defect.type)}
          >
            <Card className="p-4">
              <CardHeader>
                <h3 className="text-lg font-semibold">{defect.type}</h3>
              </CardHeader>
              <CardContent>
                <Badge variant="destructive" className="mb-2">
                  {defect.count} defects
                </Badge>
                <p>Avg Size: {defect.avg_size.toFixed(2)} mm</p>
                <p>Min Size: {defect.min_size.toFixed(2)} mm</p>
                <p>Max Size: {defect.max_size.toFixed(2)} mm</p>
              </CardContent>
            </Card>
          </div>
        ))}
    </div>
  );
}