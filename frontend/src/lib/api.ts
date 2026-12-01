import axios from "axios";

const BASE_URL = "https://fakeguard-fj8i.onrender.com";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// -------------------- Types --------------------

export interface AccountFeatures {
  profile_pic: number;
  nums_length_username: number;
  fullname_words: number;
  nums_length_fullname: number;
  name_eq_username: number;
  description_length: number;
  external_url: number;
  private: number;
  num_posts: number;
  num_followers: number;
  num_follows: number;
}

export interface PredictionResponse {
  prediction: number; // -1 inconclusive, 0 real, 1 fake
  label: "Real" | "Fake" | "Inconclusive";
  confidence: number;
  fake_probability: number;
  real_probability: number;
  risk_level: "low" | "moderate" | "high";
}

export interface ExplanationItem {
  feature: string;
  value: number;
  shap_value: number;
  direction: "increases_fake" | "decreases_fake";
}

export interface ExplanationResponse {
  prediction: number;
  label: string;
  base_value: number;
  fake_probability: number;
  contributions: ExplanationItem[];
}

export interface HistoryItem {
  id: number;
  created_at: string;
  prediction: number;
  label: string;
  confidence: number;
  fake_probability: number;
  input_summary: string;
}

export interface HistoryResponse {
  total: number;
  items: HistoryItem[];
}

export interface DashboardMetrics {
  metrics: {
    accuracy: number;
    precision: number;
    recall: number;
    f1: number;
    roc_auc: number;
  };
  confusion_matrix: number[][];
  roc_curve: { fpr: number[]; tpr: number[] };
  feature_importance: Record<string, number>;
  class_balance: { real: number; fake: number };
  dataset: {
    train_size: number;
    test_size: number;
    n_features_original: number;
    n_features_encoded: number;
  };
}

export interface HealthResponse {
  status: string;
  app: string;
  version: string;
  model_loaded: boolean;
}

// -------------------- API calls --------------------

export const detectAccount = async (
  features: AccountFeatures
): Promise<PredictionResponse> => {
  const { data } = await api.post<PredictionResponse>("/api/predict", features);
  return data;
};

export const explainAccount = async (
  features: AccountFeatures
): Promise<ExplanationResponse> => {
  const { data } = await api.post<ExplanationResponse>("/api/explain", features);
  return data;
};

export const getMetrics = async (): Promise<DashboardMetrics> => {
  const { data } = await api.get<DashboardMetrics>("/api/metrics");
  return data;
};

export const getHistory = async (limit = 50): Promise<HistoryResponse> => {
  const { data } = await api.get<HistoryResponse>(`/api/history?limit=${limit}`);
  return data;
};

export const clearHistory = async (): Promise<{ deleted: number }> => {
  const { data } = await api.delete("/api/history");
  return data;
};

export const getHealth = async (): Promise<HealthResponse> => {
  const { data } = await api.get<HealthResponse>("/api/health");
  return data;
};
// -------------------- History (typed) --------------------

export interface HistoryResponseTyped {
  total: number;
  items: {
    id: number;
    created_at: string;
    prediction: number;
    label: string;
    confidence: number;
    fake_probability: number;
    input_summary: string;
  }[];
}

export const fetchHistory = async (
  limit = 10
): Promise<HistoryResponseTyped> => {
  const { data } = await api.get<HistoryResponseTyped>(
    `/api/history?limit=${limit}`
  );
  return data;
};