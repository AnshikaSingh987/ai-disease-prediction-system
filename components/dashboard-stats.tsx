"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";

interface Prediction {
  id: string;
  symptoms: string[];
  predicted_disease: string;
  confidence: number;
  all_predictions: {
    disease: string;
    confidence: number;
    severity: string;
  }[];
  created_at: string;
}

interface DashboardStatsProps {
  predictions: Prediction[];
}

export function DashboardStats({ predictions }: DashboardStatsProps) {
  const totalPredictions = predictions.length;

  const averageConfidence =
    totalPredictions > 0
      ? Math.round(
          predictions.reduce((acc, p) => acc + p.confidence, 0) / totalPredictions
        )
      : 0;

  const uniqueDiseases = new Set(predictions.map((p) => p.predicted_disease)).size;

  const highSeverityCount = predictions.filter(
    (p) => p.all_predictions[0]?.severity === "high"
  ).length;

  const stats = [
    {
      title: "Total Predictions",
      value: totalPredictions,
      icon: Activity,
      description: "Health checks performed",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Avg. Confidence",
      value: `${averageConfidence}%`,
      icon: TrendingUp,
      description: "Prediction accuracy",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Conditions Found",
      value: uniqueDiseases,
      icon: CheckCircle2,
      description: "Unique diseases predicted",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "High Severity",
      value: highSeverityCount,
      icon: AlertTriangle,
      description: "Requiring attention",
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`w-8 h-8 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
