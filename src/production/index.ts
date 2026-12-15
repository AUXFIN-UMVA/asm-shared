// Production entry point: monthly and annual production sections and their detail views.
// Uses lucide-react and Tailwind asm-* tokens, so it is kept off the package root.
export type {
  ProductionItem,
  ProductionStageMineral,
  ProductionStage,
  ProductionMonth,
  MineralProduction,
  ProductionReport,
  LicenseProduction,
} from './types';
export { MONTHS, isAnnualCalculated, annualTotalText, buildMonthLines } from './productionUtils';
export type { MonthLine, ProductionView } from './productionUtils';
export { MonthPill, AnnualStatusBadge, DetailModal } from './ProductionBadges';
export { ViewSwitch } from './ViewSwitch';
export { MonthPanel } from './MonthPanel';
export { MineralPanel } from './MineralPanel';
export { MonthlyProductionSection } from './MonthlyProductionSection';
export { AnnualProductionSection } from './AnnualProductionSection';
export { AnnualDetailModal } from './AnnualDetailModal';
export { StageDetailModal } from './StageDetailModal';
export type { StageDetailModalProps } from './StageDetailModal';
