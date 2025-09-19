"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type DefectType = {
  type: string;
  count: number;
  avg_size: number;
  min_size: number;
  max_size: number;
};

type DefectsContextType = {
  defects: DefectType[];
  loading: boolean;
  highlightType: string | null;
  setHighlightType: (type: string | null) => void;
  fetchDefects: (rollId: string) => Promise<void>;
};

const DefectsContext = createContext<DefectsContextType | undefined>(undefined);

export const DefectsProvider = ({ children }: { children: ReactNode }) => {
  const [defects, setDefects] = useState<DefectType[]>([]);
  const [loading, setLoading] = useState(false);
  const [highlightType, setHighlightType] = useState<string | null>(null);

  const fetchDefects = async (rollId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/rolls/${rollId}/defects/summary`);
      const data = await res.json();
      setDefects(data.summary || []);
    } catch (err) {
      console.error("Failed to fetch defects:", err);
      setDefects([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DefectsContext.Provider     
      value={{ defects, loading, fetchDefects, highlightType, setHighlightType }}>
      {children}
    </DefectsContext.Provider>
  );
};

export const useDefects = () => {
  const context = useContext(DefectsContext);
  if (!context) throw new Error("useDefects must be used within a DefectsProvider");
  return context;
};