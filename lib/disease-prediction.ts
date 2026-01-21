// Disease prediction engine using rule-based symptom matching
// This simulates a machine learning model trained on medical data

export interface Symptom {
  id: string;
  name: string;
  category: string;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  severity: "low" | "medium" | "high";
  recommendations: string[];
}

export interface PredictionResult {
  disease: Disease;
  confidence: number;
  matchedSymptoms: string[];
}

// Comprehensive symptom list organized by category
export const symptoms: Symptom[] = [
  // General Symptoms
  { id: "fever", name: "Fever", category: "General" },
  { id: "fatigue", name: "Fatigue", category: "General" },
  { id: "weakness", name: "Weakness", category: "General" },
  { id: "chills", name: "Chills", category: "General" },
  { id: "night_sweats", name: "Night Sweats", category: "General" },
  { id: "weight_loss", name: "Unexplained Weight Loss", category: "General" },
  { id: "loss_of_appetite", name: "Loss of Appetite", category: "General" },

  // Respiratory Symptoms
  { id: "cough", name: "Cough", category: "Respiratory" },
  { id: "dry_cough", name: "Dry Cough", category: "Respiratory" },
  { id: "shortness_of_breath", name: "Shortness of Breath", category: "Respiratory" },
  { id: "sore_throat", name: "Sore Throat", category: "Respiratory" },
  { id: "runny_nose", name: "Runny Nose", category: "Respiratory" },
  { id: "nasal_congestion", name: "Nasal Congestion", category: "Respiratory" },
  { id: "sneezing", name: "Sneezing", category: "Respiratory" },
  { id: "wheezing", name: "Wheezing", category: "Respiratory" },
  { id: "chest_tightness", name: "Chest Tightness", category: "Respiratory" },

  // Pain Symptoms
  { id: "headache", name: "Headache", category: "Pain" },
  { id: "muscle_pain", name: "Muscle Pain", category: "Pain" },
  { id: "joint_pain", name: "Joint Pain", category: "Pain" },
  { id: "chest_pain", name: "Chest Pain", category: "Pain" },
  { id: "abdominal_pain", name: "Abdominal Pain", category: "Pain" },
  { id: "back_pain", name: "Back Pain", category: "Pain" },

  // Gastrointestinal Symptoms
  { id: "nausea", name: "Nausea", category: "Gastrointestinal" },
  { id: "vomiting", name: "Vomiting", category: "Gastrointestinal" },
  { id: "diarrhea", name: "Diarrhea", category: "Gastrointestinal" },
  { id: "constipation", name: "Constipation", category: "Gastrointestinal" },
  { id: "bloating", name: "Bloating", category: "Gastrointestinal" },
  { id: "heartburn", name: "Heartburn", category: "Gastrointestinal" },

  // Neurological Symptoms
  { id: "dizziness", name: "Dizziness", category: "Neurological" },
  { id: "confusion", name: "Confusion", category: "Neurological" },
  { id: "memory_problems", name: "Memory Problems", category: "Neurological" },
  { id: "numbness", name: "Numbness or Tingling", category: "Neurological" },
  { id: "loss_of_smell", name: "Loss of Smell", category: "Neurological" },
  { id: "loss_of_taste", name: "Loss of Taste", category: "Neurological" },

  // Skin Symptoms
  { id: "rash", name: "Skin Rash", category: "Skin" },
  { id: "itching", name: "Itching", category: "Skin" },
  { id: "skin_discoloration", name: "Skin Discoloration", category: "Skin" },
  { id: "swelling", name: "Swelling", category: "Skin" },

  // Other Symptoms
  { id: "red_eyes", name: "Red or Irritated Eyes", category: "Other" },
  { id: "swollen_lymph_nodes", name: "Swollen Lymph Nodes", category: "Other" },
  { id: "frequent_urination", name: "Frequent Urination", category: "Other" },
  { id: "excessive_thirst", name: "Excessive Thirst", category: "Other" },
];

// Disease database with associated symptoms
export const diseases: Disease[] = [
  {
    id: "common_cold",
    name: "Common Cold",
    description: "A viral infection of your nose and throat (upper respiratory tract). It's usually harmless, although it might not feel that way.",
    symptoms: ["runny_nose", "nasal_congestion", "sneezing", "sore_throat", "cough", "fatigue", "headache"],
    severity: "low",
    recommendations: [
      "Get plenty of rest",
      "Stay hydrated with water and warm fluids",
      "Use over-the-counter cold medications for symptom relief",
      "Gargle with warm salt water for sore throat",
      "Use a humidifier to add moisture to the air",
    ],
  },
  {
    id: "influenza",
    name: "Influenza (Flu)",
    description: "A contagious respiratory illness caused by influenza viruses that infect the nose, throat, and sometimes the lungs.",
    symptoms: ["fever", "chills", "muscle_pain", "headache", "fatigue", "cough", "sore_throat", "runny_nose"],
    severity: "medium",
    recommendations: [
      "Rest and stay home to prevent spreading the virus",
      "Drink plenty of fluids",
      "Take antiviral medications if prescribed within 48 hours",
      "Use over-the-counter pain relievers for fever and aches",
      "Seek medical attention if symptoms worsen",
    ],
  },
  {
    id: "covid19",
    name: "COVID-19",
    description: "An infectious disease caused by the SARS-CoV-2 virus, primarily affecting the respiratory system.",
    symptoms: ["fever", "dry_cough", "fatigue", "loss_of_smell", "loss_of_taste", "shortness_of_breath", "muscle_pain", "headache", "sore_throat"],
    severity: "high",
    recommendations: [
      "Isolate yourself and get tested immediately",
      "Monitor your oxygen levels if possible",
      "Stay hydrated and rest",
      "Seek emergency care if you have difficulty breathing",
      "Follow local health guidelines for isolation",
    ],
  },
  {
    id: "allergic_rhinitis",
    name: "Allergic Rhinitis (Hay Fever)",
    description: "An allergic response causing cold-like symptoms such as runny nose, itchy eyes, congestion, and sneezing.",
    symptoms: ["sneezing", "runny_nose", "nasal_congestion", "itching", "red_eyes", "fatigue"],
    severity: "low",
    recommendations: [
      "Avoid known allergens when possible",
      "Use antihistamines for symptom relief",
      "Try nasal corticosteroid sprays",
      "Keep windows closed during high pollen seasons",
      "Consider allergy testing for specific triggers",
    ],
  },
  {
    id: "gastroenteritis",
    name: "Gastroenteritis (Stomach Flu)",
    description: "An intestinal infection marked by watery diarrhea, abdominal cramps, nausea, vomiting, and sometimes fever.",
    symptoms: ["nausea", "vomiting", "diarrhea", "abdominal_pain", "fever", "fatigue", "muscle_pain", "headache"],
    severity: "medium",
    recommendations: [
      "Stay hydrated with clear fluids and electrolyte solutions",
      "Rest your stomach by eating bland foods",
      "Avoid dairy, caffeine, and fatty foods",
      "Wash hands frequently to prevent spreading",
      "Seek medical care if symptoms persist over 2 days",
    ],
  },
  {
    id: "migraine",
    name: "Migraine",
    description: "A type of headache that can cause severe throbbing pain, usually on one side of the head, often with nausea and sensitivity to light.",
    symptoms: ["headache", "nausea", "vomiting", "dizziness", "fatigue", "numbness"],
    severity: "medium",
    recommendations: [
      "Rest in a quiet, dark room",
      "Apply cold or warm compresses to your head",
      "Take prescribed migraine medications",
      "Stay hydrated and maintain regular sleep patterns",
      "Identify and avoid personal triggers",
    ],
  },
  {
    id: "asthma",
    name: "Asthma",
    description: "A condition in which your airways narrow and swell and may produce extra mucus, making breathing difficult.",
    symptoms: ["shortness_of_breath", "wheezing", "chest_tightness", "cough", "fatigue"],
    severity: "medium",
    recommendations: [
      "Use prescribed inhalers as directed",
      "Avoid known asthma triggers",
      "Keep rescue inhaler accessible at all times",
      "Follow your asthma action plan",
      "Seek emergency care for severe attacks",
    ],
  },
  {
    id: "bronchitis",
    name: "Bronchitis",
    description: "Inflammation of the lining of bronchial tubes, which carry air to and from the lungs.",
    symptoms: ["cough", "chest_tightness", "fatigue", "shortness_of_breath", "fever", "chills", "sore_throat"],
    severity: "medium",
    recommendations: [
      "Get plenty of rest",
      "Drink lots of fluids",
      "Use a humidifier",
      "Take over-the-counter cough suppressants",
      "See a doctor if symptoms persist over 3 weeks",
    ],
  },
  {
    id: "hypertension",
    name: "Hypertension (High Blood Pressure)",
    description: "A common condition where the long-term force of blood against artery walls is high enough to cause health problems.",
    symptoms: ["headache", "shortness_of_breath", "dizziness", "chest_pain", "fatigue", "nausea"],
    severity: "high",
    recommendations: [
      "Monitor blood pressure regularly",
      "Reduce sodium intake in your diet",
      "Exercise regularly",
      "Maintain a healthy weight",
      "Take prescribed medications as directed",
    ],
  },
  {
    id: "diabetes_symptoms",
    name: "Diabetes Warning Signs",
    description: "Symptoms that may indicate diabetes, a condition affecting how your body processes blood sugar.",
    symptoms: ["frequent_urination", "excessive_thirst", "fatigue", "weight_loss", "numbness", "weakness"],
    severity: "high",
    recommendations: [
      "Get blood sugar levels tested immediately",
      "Monitor your diet and reduce sugar intake",
      "Stay physically active",
      "Follow up with an endocrinologist",
      "Learn about diabetes management",
    ],
  },
  {
    id: "anxiety",
    name: "Anxiety Disorder",
    description: "A mental health condition characterized by persistent worry, nervousness, and physical symptoms.",
    symptoms: ["chest_tightness", "shortness_of_breath", "dizziness", "fatigue", "muscle_pain", "headache", "nausea", "numbness"],
    severity: "medium",
    recommendations: [
      "Practice deep breathing exercises",
      "Consider cognitive behavioral therapy",
      "Maintain regular exercise",
      "Limit caffeine and alcohol",
      "Speak with a mental health professional",
    ],
  },
  {
    id: "food_poisoning",
    name: "Food Poisoning",
    description: "Illness caused by eating contaminated food, usually developing within hours to days after exposure.",
    symptoms: ["nausea", "vomiting", "diarrhea", "abdominal_pain", "fever", "weakness", "loss_of_appetite"],
    severity: "medium",
    recommendations: [
      "Stay hydrated with clear fluids",
      "Rest and let symptoms pass",
      "Avoid solid foods until vomiting stops",
      "Gradually introduce bland foods",
      "Seek medical care if symptoms are severe",
    ],
  },
];

// Prediction algorithm
export function predictDisease(selectedSymptomIds: string[]): PredictionResult[] {
  if (selectedSymptomIds.length === 0) {
    return [];
  }

  const results: PredictionResult[] = [];

  for (const disease of diseases) {
    const matchedSymptoms = disease.symptoms.filter((symptom) =>
      selectedSymptomIds.includes(symptom)
    );

    if (matchedSymptoms.length > 0) {
      // Calculate confidence based on symptom match percentage
      const matchPercentage = matchedSymptoms.length / disease.symptoms.length;
      const inputCoverage = matchedSymptoms.length / selectedSymptomIds.length;
      
      // Weighted confidence: 60% symptom coverage, 40% input relevance
      const confidence = Math.round((matchPercentage * 0.6 + inputCoverage * 0.4) * 100);

      results.push({
        disease,
        confidence,
        matchedSymptoms,
      });
    }
  }

  // Sort by confidence (highest first)
  return results.sort((a, b) => b.confidence - a.confidence).slice(0, 5);
}

// Get symptoms grouped by category
export function getSymptomsByCategory(): Record<string, Symptom[]> {
  return symptoms.reduce(
    (acc, symptom) => {
      if (!acc[symptom.category]) {
        acc[symptom.category] = [];
      }
      acc[symptom.category].push(symptom);
      return acc;
    },
    {} as Record<string, Symptom[]>
  );
}
