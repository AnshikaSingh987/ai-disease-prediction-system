"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { createBrowserClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { symptoms as allSymptoms } from "@/lib/disease-prediction";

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

interface PredictionHistoryProps {
  predictions: Prediction[];
}

export function PredictionHistory({ predictions }: PredictionHistoryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const supabase = createBrowserClient();
  const router = useRouter();

  const getSymptomName = (symptomId: string) => {
    const symptom = allSymptoms.find((s) => s.id === symptomId);
    return symptom?.name || symptomId;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "low":
        return <CheckCircle2 className="w-3 h-3" />;
      case "medium":
        return <AlertCircle className="w-3 h-3" />;
      case "high":
        return <AlertTriangle className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    await supabase.from("predictions").delete().eq("id", id);
    router.refresh();
    setDeletingId(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (predictions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <Stethoscope className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-semibold mb-2">No Predictions Yet</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Start your first symptom check to see your history here
        </p>
        <Button asChild>
          <a href="/#symptom-checker">Start Symptom Check</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {predictions.map((prediction) => (
        <div
          key={prediction.id}
          className="border rounded-lg overflow-hidden"
        >
          <div
            className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() =>
              setExpandedId(expandedId === prediction.id ? null : prediction.id)
            }
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold">{prediction.predicted_disease}</h4>
                  <Badge
                    variant="outline"
                    className={getSeverityColor(
                      prediction.all_predictions[0]?.severity || "low"
                    )}
                  >
                    {getSeverityIcon(prediction.all_predictions[0]?.severity || "low")}
                    <span className="ml-1 capitalize">
                      {prediction.all_predictions[0]?.severity || "low"}
                    </span>
                  </Badge>
                  <Badge variant="secondary">{prediction.confidence}%</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {formatDate(prediction.created_at)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(prediction.id);
                  }}
                  disabled={deletingId === prediction.id}
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                </Button>
                {expandedId === prediction.id ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </div>
          </div>

          {expandedId === prediction.id && (
            <div className="px-4 pb-4 border-t bg-muted/30">
              <div className="pt-4 space-y-4">
                {/* Symptoms */}
                <div>
                  <h5 className="text-sm font-medium mb-2">Reported Symptoms</h5>
                  <div className="flex flex-wrap gap-2">
                    {prediction.symptoms.map((symptomId) => (
                      <Badge key={symptomId} variant="outline">
                        {getSymptomName(symptomId)}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* All Predictions */}
                {prediction.all_predictions.length > 1 && (
                  <div>
                    <h5 className="text-sm font-medium mb-2">
                      Other Possible Conditions
                    </h5>
                    <div className="space-y-2">
                      {prediction.all_predictions.slice(1).map((p, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 bg-background rounded-md"
                        >
                          <span className="text-sm">{p.disease}</span>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={getSeverityColor(p.severity)}
                            >
                              <span className="capitalize">{p.severity}</span>
                            </Badge>
                            <Badge variant="secondary">{p.confidence}%</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
