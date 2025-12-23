"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf } from "lucide-react";

const daysBetween = (start: Date, end: Date) => {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.max(
    0,
    Math.floor((end.getTime() - start.getTime()) / msPerDay)
  );
};

export default function CO2SavingsBento() {
  const startDate = new Date("2025-12-10");
  const gramsPerDay = 60;
  const goal = 10_000; // 10 kg = 10_000 g

  const [totalGrams, setTotalGrams] = useState(0);
  const [days, setDays] = useState(0);

  useEffect(() => {
    const today = new Date();
    const d = daysBetween(startDate, today);
    setDays(d);
    setTotalGrams(d * gramsPerDay);
  }, []);

  const progress = Math.min((totalGrams / goal) * 100, 100);

  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-3 max-w-[340px] text-sm mx-auto">
        {/* MAIN */}
        <Card className="col-span-2 rounded-lg shadow-sm">
          <CardContent className="p-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">CO₂ saved</p>
              <h2 className="text-xl font-semibold mt-0.5">
                {(totalGrams / 1000).toFixed(2)} kg
              </h2>
              <p className="text-xs text-muted-foreground">
                {days} days × {gramsPerDay} g
              </p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
              <Leaf size={16} className="text-green-600" />
            </div>
          </CardContent>
        </Card>

        {/* DAILY */}
        <Card className="rounded-lg">
          <CardContent className="p-2.5">
            <p className="text-xs text-muted-foreground">Daily</p>
            <p className="font-medium mt-0.5">{gramsPerDay} g</p>
            <Progress value={100} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        {/* GOAL */}
        <Card className="rounded-lg">
          <CardContent className="p-2.5">
            <p className="text-xs text-muted-foreground">Goal</p>
            <p className="font-medium mt-0.5">10 kg</p>
            <Progress value={progress} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        {/* MINI GRAPH */}
        <Card className="col-span-2 rounded-lg">
          <CardContent className="p-2.5">
            <p className="text-xs text-muted-foreground mb-1">
              Last 7 days
            </p>
            <div className="flex items-end gap-1 h-10">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 rounded bg-green-500/80"
                  style={{ height: `${35 + i * 5}%` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
