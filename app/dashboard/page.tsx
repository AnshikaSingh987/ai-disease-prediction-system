import { createServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Header } from "@/components/header";
import { PredictionHistory } from "@/components/prediction-history";
import { DashboardStats } from "@/components/dashboard-stats";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Activity, ArrowRight, Stethoscope } from "lucide-react";
import Link from "next/link";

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

export default async function DashboardPage() {
  const supabase = await createServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: predictions } = await supabase
    .from("predictions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const typedPredictions = (predictions || []) as Prediction[];

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">
            Track your health predictions and monitor your wellness journey
          </p>
        </div>

        {/* Stats Section */}
        <DashboardStats predictions={typedPredictions} />

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">New Symptom Check</CardTitle>
                  <CardDescription>
                    Start a new health prediction
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/#symptom-checker">
                  Start Check
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">Your Activity</CardTitle>
                  <CardDescription>
                    {typedPredictions.length > 0
                      ? `${typedPredictions.length} predictions saved`
                      : "No predictions yet"}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {typedPredictions.length > 0
                  ? `Last check: ${new Date(typedPredictions[0].created_at).toLocaleDateString()}`
                  : "Start your first symptom check to track your health"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Prediction History */}
        <Card>
          <CardHeader>
            <CardTitle>Prediction History</CardTitle>
            <CardDescription>
              View all your past health predictions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PredictionHistory predictions={typedPredictions} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
