"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  getSymptomsByCategory,
  predictDisease,
  type PredictionResult,
} from "@/lib/disease-prediction";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Activity,
  Stethoscope,
  AlertTriangle,
} from "lucide-react";
import { createBrowserClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

interface SymptomCheckerProps {
  user: User | null;
}

export function SymptomChecker({ user }: SymptomCheckerProps) {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const supabase = createBrowserClient();

  const symptomsByCategory = getSymptomsByCategory();

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((id) => id !== symptomId)
        : [...prev, symptomId]
    );
    setPredictions([]);
    setSaved(false);
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0) return;

    setLoading(true);
    setSaved(false);

    // Simulate processing time for realism
    await new Promise((resolve) => setTimeout(resolve, 800));

    const results = predictDisease(selectedSymptoms);
    setPredictions(results);
    setLoading(false);
  };

  const handleSavePrediction = async () => {
    if (!user || predictions.length === 0) return;

    const topPrediction = predictions[0];
    
    const { error } = await supabase.from("predictions").insert({
      user_id: user.id,
      symptoms: selectedSymptoms,
      predicted_disease: topPrediction.disease.name,
      confidence: topPrediction.confidence,
      all_predictions: predictions.map((p) => ({
        disease: p.disease.name,
        confidence: p.confidence,
        severity: p.disease.severity,
      })),
    });

    if (!error) {
      setSaved(true);
    }
  };

  const handleReset = () => {
    setSelectedSymptoms([]);
    setPredictions([]);
    setSaved(false);
  };

  const getSeverityColor = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
    }
  };

  const getSeverityIcon = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "low":
        return <CheckCircle2 className="w-4 h-4" />;
      case "medium":
        return <AlertCircle className="w-4 h-4" />;
      case "high":
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Symptom Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-primary" />
            Select Your Symptoms
          </CardTitle>
          <CardDescription>
            Choose all symptoms you are currently experiencing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion
            type="multiple"
            defaultValue={Object.keys(symptomsByCategory)}
            className="w-full"
          >
            {Object.entries(symptomsByCategory).map(([category, symptoms]) => (
              <AccordionItem key={category} value={category}>
                <AccordionTrigger className="text-sm font-medium">
                  {category}
                  {symptoms.some((s) => selectedSymptoms.includes(s.id)) && (
                    <Badge variant="secondary" className="ml-2">
                      {symptoms.filter((s) => selectedSymptoms.includes(s.id)).length}
                    </Badge>
                  )}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {symptoms.map((symptom) => (
                      <div
                        key={symptom.id}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={symptom.id}
                          checked={selectedSymptoms.includes(symptom.id)}
                          onCheckedChange={() => handleSymptomToggle(symptom.id)}
                        />
                        <Label
                          htmlFor={symptom.id}
                          className="text-sm cursor-pointer"
                        >
                          {symptom.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="flex flex-wrap gap-3 mt-6">
            <Button
              onClick={handlePredict}
              disabled={selectedSymptoms.length === 0 || loading}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Activity className="mr-2 h-4 w-4" />
                  Get Prediction
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={selectedSymptoms.length === 0}
            >
              Reset
            </Button>
          </div>

          {selectedSymptoms.length > 0 && (
            <p className="text-sm text-muted-foreground mt-3">
              {selectedSymptoms.length} symptom(s) selected
            </p>
          )}
        </CardContent>
      </Card>

      {/* Prediction Results */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Prediction Results
          </CardTitle>
          <CardDescription>
            {predictions.length > 0
              ? "Based on your symptoms, here are the possible conditions"
              : "Select symptoms and click predict to see results"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {predictions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Stethoscope className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Your prediction results will appear here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {predictions.map((prediction, index) => (
                <div
                  key={prediction.disease.id}
                  className={`p-4 rounded-lg border ${
                    index === 0 ? "border-primary bg-primary/5" : "bg-muted/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{prediction.disease.name}</h4>
                        {index === 0 && (
                          <Badge variant="default" className="text-xs">
                            Top Match
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {prediction.disease.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className={getSeverityColor(prediction.disease.severity)}
                        >
                          {getSeverityIcon(prediction.disease.severity)}
                          <span className="ml-1 capitalize">
                            {prediction.disease.severity} Severity
                          </span>
                        </Badge>
                        <Badge variant="secondary">
                          {prediction.confidence}% confidence
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {index === 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <h5 className="text-sm font-medium mb-2">Recommendations:</h5>
                      <ul className="space-y-1">
                        {prediction.disease.recommendations.slice(0, 3).map((rec, i) => (
                          <li
                            key={i}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Disclaimer */}
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-amber-800 mb-1">
                      Important Disclaimer
                    </h5>
                    <p className="text-sm text-amber-700">
                      This prediction is for informational purposes only and should
                      not replace professional medical advice. Please consult a
                      healthcare provider for proper diagnosis and treatment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              {user && (
                <Button
                  onClick={handleSavePrediction}
                  variant="outline"
                  className="w-full bg-transparent"
                  disabled={saved}
                >
                  {saved ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
                      Saved to History
                    </>
                  ) : (
                    "Save to My History"
                  )}
                </Button>
              )}

              {!user && (
                <p className="text-sm text-center text-muted-foreground">
                  <a href="/auth/sign-up" className="text-primary hover:underline">
                    Sign up
                  </a>{" "}
                  to save your prediction history
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
