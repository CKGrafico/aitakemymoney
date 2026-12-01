export type UsageRow = {
  id: string;
  model: string;
  model_display: string;
  monthly_yi: number;
  confidence: string;
  data_date: string;
};

export const POINTS_URL = "https://real-api-pricing.vercel.app/data/points.json";

export const GENERATED_AT = "2026-11-25";

export const USAGE_ROWS: UsageRow[] = [
  {
    "id": "chatgpt_plus::gpt-5.6-sol",
    "model": "gpt-5.6-sol",
    "model_display": "GPT 5.6 Sol",
    "monthly_yi": 6.16,
    "confidence": "medium",
    "data_date": "2026-07-30"
  },
  {
    "id": "chatgpt_pro_20x::gpt-5.6-sol",
    "model": "gpt-5.6-sol",
    "model_display": "GPT 5.6 Sol",
    "monthly_yi": 129.02,
    "confidence": "high",
    "data_date": "2026-06-10~2026-09-06"
  },
  {
    "id": "chatgpt_plus::gpt-5.6-luna",
    "model": "gpt-5.6-luna",
    "model_display": "GPT 5.6 Luna",
    "monthly_yi": 70.58,
    "confidence": "high",
    "data_date": "2026-09-08"
  },
  {
    "id": "chatgpt_plus::gpt-6-astra",
    "model": "gpt-6-astra",
    "model_display": "GPT-6 Astra",
    "monthly_yi": 1.59,
    "confidence": "high",
    "data_date": "2026-09-11"
  },
  {
    "id": "chatgpt_plus::gpt-6-sol",
    "model": "gpt-6-sol",
    "model_display": "GPT-6 Sol",
    "monthly_yi": 11,
    "confidence": "high",
    "data_date": "2026-09-24"
  },
  {
    "id": "chatgpt_plus::gpt-6-luna",
    "model": "gpt-6-luna",
    "model_display": "GPT-6 Luna",
    "monthly_yi": 92.03,
    "confidence": "high",
    "data_date": "2026-09-27~2026-09-28"
  },
  {
    "id": "chatgpt_plus::gpt-6.1-sol",
    "model": "gpt-6.1-sol",
    "model_display": "GPT-6.1 Sol",
    "monthly_yi": 15.16,
    "confidence": "high",
    "data_date": "2026-11-09"
  },
  {
    "id": "chatgpt_pro_20x::gpt-6-astra",
    "model": "gpt-6-astra",
    "model_display": "GPT-6 Astra",
    "monthly_yi": 38.12,
    "confidence": "medium",
    "data_date": "2026-09-07~2026-09-21"
  },
  {
    "id": "google_ai_pro_us::gemini-3.8-flash",
    "model": "gemini-3.8-flash",
    "model_display": "Gemini 3.8 Flash",
    "monthly_yi": 31.34,
    "confidence": "high",
    "data_date": "2026-09-12~2026-09-27"
  },
  {
    "id": "google_ai_pro_us::gemini-3.6-flash",
    "model": "gemini-3.6-flash",
    "model_display": "Gemini 3.6 Flash",
    "monthly_yi": 24.89,
    "confidence": "medium",
    "data_date": "2026-09-13~2026-09-27"
  },
  {
    "id": "google_ai_pro_us::gemini-4-argon",
    "model": "gemini-4-argon",
    "model_display": "Gemini 4 Argon",
    "monthly_yi": 0.85,
    "confidence": "low",
    "data_date": "2026-10-16"
  },
  {
    "id": "google_ai_pro_us::gemini-4-neon",
    "model": "gemini-4-neon",
    "model_display": "Gemini 4 Neon",
    "monthly_yi": 6.91,
    "confidence": "medium",
    "data_date": "2026-11-20"
  },
  {
    "id": "google_ai_ultra_5x_us::gemini-4-neon",
    "model": "gemini-4-neon",
    "model_display": "Gemini 4 Neon",
    "monthly_yi": 43.06,
    "confidence": "medium",
    "data_date": "2026-11-23~2026-11-25"
  },
  {
    "id": "google_ai_ultra_20x_us::gemini-4-neon",
    "model": "gemini-4-neon",
    "model_display": "Gemini 4 Neon",
    "monthly_yi": 141.55,
    "confidence": "medium",
    "data_date": "2026-11-23~2026-11-25"
  },
  {
    "id": "claude_pro::claude-opus-5",
    "model": "claude-opus-5",
    "model_display": "Claude Opus 5",
    "monthly_yi": 25.89,
    "confidence": "high",
    "data_date": "2026-09-14~2026-09-22"
  },
  {
    "id": "claude_max_20x::claude-opus-5",
    "model": "claude-opus-5",
    "model_display": "Claude Opus 5",
    "monthly_yi": 157,
    "confidence": "medium",
    "data_date": "2026-08"
  },
  {
    "id": "claude_max_20x::claude-fable-5.1",
    "model": "claude-fable-5.1",
    "model_display": "Claude Fable 5.1",
    "monthly_yi": 17.28,
    "confidence": "medium",
    "data_date": "2026-09-04~2026-09-05"
  },
  {
    "id": "claude_max_20x::claude-opus-5.5",
    "model": "claude-opus-5.5",
    "model_display": "Claude Opus 5.5",
    "monthly_yi": 315.38,
    "confidence": "medium",
    "data_date": "2026-09-22~2026-09-27"
  },
  {
    "id": "claude_max_5x::claude-opus-5.5",
    "model": "claude-opus-5.5",
    "model_display": "Claude Opus 5.5",
    "monthly_yi": 183.34,
    "confidence": "medium",
    "data_date": "2026-09-29~2026-10-03"
  },
  {
    "id": "claude_pro::claude-opus-5.5",
    "model": "claude-opus-5.5",
    "model_display": "Claude Opus 5.5",
    "monthly_yi": 30.46,
    "confidence": "high",
    "data_date": "2026-09-22~2026-11-07"
  },
  {
    "id": "claude_pro::claude-fable-5.2",
    "model": "claude-fable-5.2",
    "model_display": "Claude Fable 5.2",
    "monthly_yi": 7.82,
    "confidence": "medium",
    "data_date": "2026-11-09"
  },
  {
    "id": "opencode_go::grok-4.7",
    "model": "grok-4.7",
    "model_display": "Grok 4.7",
    "monthly_yi": 0.265,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::gpt-5.6-luna",
    "model": "gpt-5.6-luna",
    "model_display": "GPT 5.6 Luna",
    "monthly_yi": 4.934,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::claude-haiku-5.5",
    "model": "claude-haiku-5.5",
    "model_display": "Claude Haiku 5.5",
    "monthly_yi": 10.204,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::gpt-6-luna",
    "model": "gpt-6-luna",
    "model_display": "GPT-6 Luna",
    "monthly_yi": 10.204,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::glm-5.3-flash",
    "model": "glm-5.3-flash",
    "model_display": "GLM 5.3 Flash",
    "monthly_yi": 16.973,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::glm-5.3",
    "model": "glm-5.3",
    "model_display": "GLM 5.3",
    "monthly_yi": 6.468,
    "confidence": "medium",
    "data_date": "2026-11-18"
  },
  {
    "id": "opencode_go::glm-5.2",
    "model": "glm-5.2",
    "model_display": "GLM 5.2",
    "monthly_yi": 1.94,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::kimi-k3",
    "model": "kimi-k3",
    "model_display": "Kimi K3",
    "monthly_yi": 0.34,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::kimi-k3.1-pro",
    "model": "kimi-k3.1-pro",
    "model_display": "Kimi K3.1 Pro",
    "monthly_yi": 0.51,
    "confidence": "medium",
    "data_date": "2026-10-30"
  },
  {
    "id": "opencode_go::kimi-k2.7-code",
    "model": "kimi-k2.7-code",
    "model_display": "Kimi K2.7 Code",
    "monthly_yi": 2.631,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::longcat-2.0",
    "model": "longcat-2.0",
    "model_display": "LongCat 2.0",
    "monthly_yi": 31.056,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::mimo-v2.5",
    "model": "mimo-v2.5",
    "model_display": "MiMo V2.5",
    "monthly_yi": 78.782,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::mimo-v2.5-pro",
    "model": "mimo-v2.5-pro",
    "model_display": "MiMo V2.5 Pro",
    "monthly_yi": 8.004,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::mimo-v2.6-flash",
    "model": "mimo-v2.6-flash",
    "model_display": "MiMo V2.6 Flash",
    "monthly_yi": 78.782,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::mimo-v2.6-pro",
    "model": "mimo-v2.6-pro",
    "model_display": "MiMo V2.6 Pro",
    "monthly_yi": 8.004,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::minimax-m3",
    "model": "minimax-m3",
    "model_display": "MiniMax M3",
    "monthly_yi": 8.368,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::minimax-m3.1-flash",
    "model": "minimax-m3.1-flash",
    "model_display": "MiniMax M3.1 Flash",
    "monthly_yi": 9.39,
    "confidence": "medium",
    "data_date": "2026-10-30"
  },
  {
    "id": "opencode_go::muse-spark-1.3-contributor",
    "model": "muse-spark-1.3-contributor",
    "model_display": "Muse Spark 1.3 Contributor",
    "monthly_yi": 110.294,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::muse-spark-1.2-contributor",
    "model": "muse-spark-1.2-contributor",
    "model_display": "Muse Spark 1.2 Contributor",
    "monthly_yi": 110.294,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::qwen4-max",
    "model": "qwen4-max",
    "model_display": "Qwen4 Max",
    "monthly_yi": 1.13,
    "confidence": "medium",
    "data_date": "2026-11-17"
  },
  {
    "id": "opencode_go::qwen3.8-max",
    "model": "qwen3.8-max",
    "model_display": "Qwen3.8 Max",
    "monthly_yi": 0.465,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::qwen3.8-flash",
    "model": "qwen3.8-flash",
    "model_display": "Qwen3.8 Flash",
    "monthly_yi": 13.876,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::qwen3.7-plus",
    "model": "qwen3.7-plus",
    "model_display": "Qwen3.7 Plus",
    "monthly_yi": 10.563,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::deepseek-v4.1-flash",
    "model": "deepseek-v4.1-flash",
    "model_display": "DeepSeek V4.1 Flash",
    "monthly_yi": 103.52,
    "confidence": "medium",
    "data_date": "2026-10-30"
  },
  {
    "id": "opencode_go::deepseek-v4-pro",
    "model": "deepseek-v4-pro",
    "model_display": "DeepSeek V4 Pro",
    "monthly_yi": 3.142,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::hy4",
    "model": "hy4",
    "model_display": "Hy4",
    "monthly_yi": 8.098,
    "confidence": "medium",
    "data_date": "2026-11-05"
  },
  {
    "id": "opencode_go::hy4-preview",
    "model": "hy4-preview",
    "model_display": "Hy4 Preview",
    "monthly_yi": 4.049,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::hy3",
    "model": "hy3",
    "model_display": "Hy3",
    "monthly_yi": 14.87,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::gemini-4-argon-contributor",
    "model": "gemini-4-argon-contributor",
    "model_display": "Gemini 4 Argon Contributor",
    "monthly_yi": 0.761,
    "confidence": "medium",
    "data_date": "2026-09-30"
  },
  {
    "id": "opencode_go::step-5-preview",
    "model": "step-5-preview",
    "model_display": "Step 5 Preview",
    "monthly_yi": 1.107,
    "confidence": "medium",
    "data_date": "2026-09-30"
  }
];
