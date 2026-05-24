/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GeoScanRequest {
  websiteUrl: string;
  companyName: string;
  companyDescription: string;
  targetKeywords: string;
}

export interface OptimizationItem {
  title: string;
  current: string;
  recommendation: string;
}

export interface RagItem {
  item: string;
  score: number; // 0 to 100
  status: 'Ready' | 'Needs Work' | 'Critical';
  advice: string;
}

export interface IntentMappingItem {
  query: string;
  intent: string;
  simulatedResponse: string;
  recommendation: string;
}

export interface GeoScanResult {
  companyName: string;
  llmVisibilityScore: number; // 0 to 100
  citationsCount: number; // e.g. 3x, etc.
  entitySalienceScore: number; // e.g. 85%, etc.
  brandStatusAlert: string;
  llmCitationOptimizations: OptimizationItem[];
  ragReadinessAudit: RagItem[];
  predictiveIntentMap: IntentMappingItem[];
  frequentlyAskedQuestions: Array<{ question: string; answer: string }>;
}

export interface ConsultaForm {
  firstName: string;
  lastName: string;
  corporateEmail: string;
  primaryObjective: string;
}
