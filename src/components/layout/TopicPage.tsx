import { useParams, Link } from 'react-router-dom';
import { getTopic } from '@/content/chapters';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { TabView } from '@/components/ui/TabView';
import { ChevronRight, Sparkles } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { QuizTab } from '@/components/quiz/QuizTab';

const interactiveComponents: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  DistributionExplorer: lazy(() => import('@/components/interactive/DistributionExplorer')),
  CLTSimulator: lazy(() => import('@/components/interactive/CLTSimulator')),
  MLEVisualizer: lazy(() => import('@/components/interactive/MLEVisualizer')),
  HypothesisTestViz: lazy(() => import('@/components/interactive/HypothesisTestViz')),
  CISimulator: lazy(() => import('@/components/interactive/CISimulator')),
};

export function TopicPage() {
  const { chapterId, topicId } = useParams<{ chapterId: string; topicId: string }>();
  const result = getTopic(chapterId!, topicId!);

  if (!result) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Topic not found</h2>
          <Link to="/" className="text-blue-500 hover:underline">Go home</Link>
        </div>
      </div>
    );
  }

  const { chapter, topic } = result;
  const InteractiveComponent = topic.interactive ? interactiveComponents[topic.interactive] : null;

  const tabs = [
    {
      id: 'theory',
      label: 'Theory',
      content: <MarkdownRenderer content={topic.content} />,
    },
    {
      id: 'examples',
      label: 'Examples',
      content: <MarkdownRenderer content={topic.examples} />,
    },
    {
      id: 'notes',
      label: 'Notes',
      content: <MarkdownRenderer content={topic.notes} />,
    },
    {
      id: 'homework',
      label: 'Homework',
      content: <MarkdownRenderer content={topic.homework} />,
    },
    {
      id: 'quiz',
      label: 'Quiz',
      content: <QuizTab chapterId={chapter.id} topicId={topic.id} />,
    },
  ];

  if (InteractiveComponent) {
    tabs.push({
      id: 'interactive',
      label: 'Interactive',
      content: (
        <ErrorBoundary>
          <Suspense fallback={<div className="py-12 text-center text-slate-400">Loading visualization...</div>}>
            <InteractiveComponent />
          </Suspense>
        </ErrorBoundary>
      ),
    });
  }

  const topicIdx = chapter.topics.findIndex(t => t.id === topic.id);
  const prevTopic = topicIdx > 0 ? chapter.topics[topicIdx - 1] : null;
  const nextTopic = topicIdx < chapter.topics.length - 1 ? chapter.topics[topicIdx + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
        <Link to="/" className="hover:text-blue-500 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span>Ch {chapter.number}: {chapter.title}</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 dark:text-slate-200">{topic.title}</span>
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-xs font-mono font-bold text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded">
            §{topic.section}
          </span>
          {InteractiveComponent && (
            <span className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
              <Sparkles className="w-3.5 h-3.5" /> Interactive demo available
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{topic.title}</h1>
      </div>

      <TabView tabs={tabs} />

      <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
        {prevTopic ? (
          <Link
            to={`/chapter/${chapter.id}/${prevTopic.id}`}
            className="text-sm text-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
          >
            &larr; {prevTopic.title}
          </Link>
        ) : <div />}
        {nextTopic ? (
          <Link
            to={`/chapter/${chapter.id}/${nextTopic.id}`}
            className="text-sm text-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
          >
            {nextTopic.title} &rarr;
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
