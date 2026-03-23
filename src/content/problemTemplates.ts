import {
  genSampleMeanVar, genNormalSamplingDist,
  genExpFamilySuffStat,
  genMLE_Normal, genMLE_Exponential, genFisherInfo,
  genTestCriticalValue, genPowerComputation,
  genCIWidth, genSampleSizeForCI,
  genDeltaMethod,
  type GeneratedProblem,
} from '@/utils/problemGenerators';

export interface ProblemTemplate {
  id: string;
  chapter: number;
  title: string;
  generator: () => GeneratedProblem;
}

export const problemTemplates: ProblemTemplate[] = [
  { id: 'p-05-01', chapter: 5, title: 'Compute Var(X̄)', generator: genSampleMeanVar },
  { id: 'p-05-02', chapter: 5, title: 'Normal Sampling Degrees of Freedom', generator: genNormalSamplingDist },
  { id: 'p-06-01', chapter: 6, title: 'Exponential Family Sufficient Statistic', generator: genExpFamilySuffStat },
  { id: 'p-07-01', chapter: 7, title: 'MLE for Normal Mean', generator: genMLE_Normal },
  { id: 'p-07-02', chapter: 7, title: 'MLE for Exponential Rate', generator: genMLE_Exponential },
  { id: 'p-07-03', chapter: 7, title: 'Fisher Information', generator: genFisherInfo },
  { id: 'p-08-01', chapter: 8, title: 'Z-Test Critical Value', generator: genTestCriticalValue },
  { id: 'p-08-02', chapter: 8, title: 'Power of a Z-Test', generator: genPowerComputation },
  { id: 'p-09-01', chapter: 9, title: 'CI Width', generator: genCIWidth },
  { id: 'p-09-02', chapter: 9, title: 'Required Sample Size for CI', generator: genSampleSizeForCI },
  { id: 'p-10-01', chapter: 10, title: 'Delta Method Asymptotic Variance', generator: genDeltaMethod },
];
