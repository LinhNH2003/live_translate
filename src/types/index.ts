export type ConnectionState = 
  | 'idle' 
  | 'requesting_permission' 
  | 'connecting' 
  | 'reconnecting'
  | 'listening' 
  | 'paused' 
  | 'error';

export type AudioSourceType = 'microphone' | 'system';

export type SubtitleViewMode = 'vi_only' | 'bilingual';

export type FontSizeOption = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface TranslationSegment {
  id: string;
  timestamp: number;
  originalEn?: string;
  translatedVi: string;
  isPartial?: boolean;
  isPauseMarker?: boolean;
  pauseDurationSec?: number;
}

export type NoiseSuppressionLevel = 'off' | 'low' | 'medium' | 'high';

export type TranslationTopic = 
  | 'tech_dev' 
  | 'business_finance' 
  | 'academic_science' 
  | 'general';

export type TranslationTone = 
  | 'professional_conference' 
  | 'friendly_colleague' 
  | 'casual';

export interface AppSettings {
  apiKey: string;
  model: string;
  targetLanguageCode: string; // e.g. 'vi'
  echoTargetLanguage: boolean;
  playAudioOutput: boolean;
  viewMode: SubtitleViewMode;
  fontSize: FontSizeOption;
  lineHeight: 'normal' | 'relaxed' | 'loose';
  maxWidth: 'default' | 'narrow' | 'wide' | 'full';
  autoScroll: boolean;
  selectedAudioDeviceId: string;
  audioSourceType: AudioSourceType;
  theme: 'dark' | 'light';
  showTimestamps: boolean;
  highContrast: boolean;
  filterFillerWords: boolean;
  customGlossary: string;
  translationTopic: TranslationTopic;
  translationTone: TranslationTone;
  noiseSuppressionLevel: NoiseSuppressionLevel;
  enableVoiceCompressor: boolean;
  enableSpeechClarityBoost: boolean;
  enableSileroVAD: boolean;
}

export const LIVE_TRANSLATE_MODEL = 'models/gemini-4-live-translate';
export const LIVE_MODEL = 'models/gemini-4-live';

// Model thế hệ trước -> model Gemini 4 thay thế (theo hướng dẫn migrate của Google)
const REPLACED_MODELS: Record<string, string> = {
  'gemini-3.5-live-translate-preview': LIVE_TRANSLATE_MODEL,
  'gemini-3.8-live': LIVE_MODEL,
  'gemini-3.8-live-extended-thinking': LIVE_MODEL,
};

/** Chuyển model cũ đã lưu trong localStorage sang Gemini 4; giữ nguyên các mã tùy chỉnh khác. */
export function upgradeModel(model: string): string {
  return REPLACED_MODELS[model.replace(/^models\//, '')] ?? model;
}

export const DEFAULT_SETTINGS: AppSettings = {
  apiKey: (import.meta as any).env?.API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY || '',
  model: LIVE_TRANSLATE_MODEL,
  targetLanguageCode: 'vi',
  echoTargetLanguage: true,
  playAudioOutput: false,
  viewMode: 'vi_only',
  fontSize: 'md',
  lineHeight: 'relaxed',
  maxWidth: 'default',
  autoScroll: true,
  selectedAudioDeviceId: '',
  audioSourceType: 'microphone',
  theme: 'dark',
  showTimestamps: true,
  highContrast: false,
  filterFillerWords: true,
  customGlossary: '',
  translationTopic: 'tech_dev',
  translationTone: 'professional_conference',
  noiseSuppressionLevel: 'medium',
  enableVoiceCompressor: true,
  enableSpeechClarityBoost: true,
  enableSileroVAD: true,
};

export interface AudioDeviceOption {
  deviceId: string;
  label: string;
}
