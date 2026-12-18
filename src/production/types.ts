/**
 * Monthly and annual production shapes returned by the ASM API.
 * Owned here so every app that shows production data uses the same types.
 */

export interface ProductionItem { stage: string; quantity: number | null; unit: string | null }
export interface ProductionStageMineral { name: string; grade: number | null; metal_content: number | null }
export interface ProductionStage { stage: string; quantity: number | null; unit: string | null; minerals: ProductionStageMineral[] }
export interface ProductionMonth {
  month: number;
  status: 'submitted' | 'due' | 'upcoming';
  /** Production verification against the inspection, when available. */
  verification?: 'higher' | 'consistent' | 'lower' | null;
  report_id: string | null;
  items: ProductionItem[];
  stages: ProductionStage[];
}
export interface MineralProduction {
  name: string;
  monthly: ProductionMonth[];
  annual: { total: number; unit: string | null; status: 'calculated' | 'pending' };
}
export interface ProductionReport {
  report_id: string;
  month: number;
  description: string;
  stages: ProductionStage[];
}
export interface LicenseProduction {
  license_id: string;
  year: number;
  minerals: MineralProduction[];
  reports: ProductionReport[];
}
