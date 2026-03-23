import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

const demos: Record<string, { title: string; component: React.LazyExoticComponent<React.ComponentType> }> = {
  'distribution-explorer': {
    title: 'Distribution Explorer',
    component: lazy(() => import('@/components/interactive/DistributionExplorer')),
  },
  'clt-simulator': {
    title: 'Central Limit Theorem Simulator',
    component: lazy(() => import('@/components/interactive/CLTSimulator')),
  },
  'mle-visualizer': {
    title: 'MLE Visualizer',
    component: lazy(() => import('@/components/interactive/MLEVisualizer')),
  },
  'hypothesis-test': {
    title: 'Hypothesis Test Visualizer',
    component: lazy(() => import('@/components/interactive/HypothesisTestViz')),
  },
  'ci-simulator': {
    title: 'Confidence Interval Simulator',
    component: lazy(() => import('@/components/interactive/CISimulator')),
  },
};

export function InteractivePage() {
  const { demoId } = useParams<{ demoId: string }>();
  const demo = demoId ? demos[demoId] : undefined;

  if (!demo) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Demo not found</h2>
          <Link to="/" className="text-blue-500 hover:underline">Go home</Link>
        </div>
      </div>
    );
  }

  const Component = demo.component;

  return (
    <div className="max-w-5xl mx-auto px-6 py-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
        <Link to="/" className="hover:text-blue-500 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 dark:text-slate-200">{demo.title}</span>
      </div>
      <ErrorBoundary>
        <Suspense fallback={<div className="py-12 text-center text-slate-400">Loading visualization...</div>}>
          <Component />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
