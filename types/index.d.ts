export interface BenchmarkSummary {
  releaseVersion: string;
  revalidatedAt: string;
  agenciesAudited: number;
  operatorsAudited: number;
  suburbsIndexed: number;
  pricingBandsAudIncGst: Record<string, { low: number; high: number }>;
  pmHighlights: Record<string, number>;
  transparencyHighlights: Record<string, number>;
}

export declare const BENCHMARKS: Record<string, unknown>;
export declare function getHeadlineSummary(): BenchmarkSummary;
export declare function filterAgencies(opts?: {
  carpetMode?: string;
  citesForm14a?: boolean;
  discloses3DayRule?: boolean;
}): Array<Record<string, unknown>>;
export declare function filterOperators(opts?: {
  publishesFullBondPricing?: boolean;
  disclosesGst?: boolean;
  publishesAbn?: boolean;
}): Array<Record<string, unknown>>;
export declare function getSuburbsByRegion(region?: string | null): Array<Record<string, unknown>>;
