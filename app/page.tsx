import { Header } from "@/components/header";
import { SymptomChecker } from "@/components/symptom-checker";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createServerClient } from "@/lib/supabase/server";
import {
  Activity,
  Brain,
  ClipboardList,
  History,
  Shield,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default async function HomePage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Activity className="w-4 h-4" />
              AI-Powered Health Predictions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Understand Your Symptoms with{" "}
              <span className="text-primary">Intelligent Analysis</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
              Enter your symptoms and receive instant AI-powered disease
              predictions. Track your health history and get personalized
              recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="#symptom-checker">
                  Start Symptom Check
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              {!user && (
                <Button size="lg" variant="outline" asChild>
                  <Link href="/auth/sign-up">Create Free Account</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Powerful Health Analysis Features
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our system uses advanced algorithms to analyze your symptoms and
              provide accurate disease predictions with actionable
              recommendations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Smart Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Advanced rule-based engine trained on medical data to provide
                  accurate disease predictions.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <ClipboardList className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">40+ Symptoms</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Comprehensive symptom database covering respiratory,
                  gastrointestinal, neurological, and more.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <History className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Health History</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Track all your predictions over time and monitor patterns in
                  your health journey.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Secure & Private</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Your health data is encrypted and protected with Row Level
                  Security policies.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get your health prediction in three simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-semibold mb-2">Select Symptoms</h3>
              <p className="text-sm text-muted-foreground">
                Choose all the symptoms you are currently experiencing from our
                comprehensive list
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-semibold mb-2">Get Prediction</h3>
              <p className="text-sm text-muted-foreground">
                Our AI analyzes your symptoms and returns possible conditions
                with confidence scores
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-semibold mb-2">Take Action</h3>
              <p className="text-sm text-muted-foreground">
                Review recommendations and consult with a healthcare provider if
                needed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Symptom Checker Section */}
      <section id="symptom-checker" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Stethoscope className="w-4 h-4" />
              Symptom Checker
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Check Your Symptoms Now
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select your symptoms below and get instant AI-powered health
              predictions
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <SymptomChecker user={user} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto text-center">
              <CardHeader>
                <CardTitle className="text-2xl">
                  Track Your Health Journey
                </CardTitle>
                <CardDescription className="text-base">
                  Create a free account to save your predictions, track your
                  health history, and get personalized insights.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" asChild>
                  <Link href="/auth/sign-up">
                    Create Free Account
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              <span className="font-semibold">HealthPredict</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              This is a demonstration project. Always consult healthcare
              professionals for medical advice.
            </p>
            <p className="text-sm text-muted-foreground">
              Built with Next.js & Supabase
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
