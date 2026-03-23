import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type { Components } from 'react-markdown';

interface Props {
  content: string;
  className?: string;
}

const components: Components = {
  h2({ children }) {
    const text = String(children);
    let cardClass = '';

    if (/^Definition/i.test(text)) cardClass = 'def-card';
    else if (/^Theorem|^Lemma|^Corollary/i.test(text)) cardClass = 'thm-card';
    else if (/^Example/i.test(text)) cardClass = 'example-card';
    else if (/^Note|^Remark/i.test(text)) cardClass = 'note-card';

    if (cardClass) {
      return (
        <div className={cardClass}>
          <h2 className="text-base font-bold mb-0 mt-0 border-0 pb-0">{children}</h2>
        </div>
      );
    }

    return <h2>{children}</h2>;
  },
  h3({ children }) {
    const text = String(children);

    if (/^Definition/i.test(text)) {
      return (
        <div className="def-card">
          <h3 className="text-base font-bold mb-0 mt-0">{children}</h3>
        </div>
      );
    }
    if (/^Theorem|^Lemma|^Corollary/i.test(text)) {
      return (
        <div className="thm-card">
          <h3 className="text-base font-bold mb-0 mt-0">{children}</h3>
        </div>
      );
    }
    if (/^Proof/i.test(text)) {
      return <h3 className="italic text-slate-600 dark:text-slate-400 text-sm mt-2 mb-1">{children}</h3>;
    }

    return <h3>{children}</h3>;
  },
  table({ children }) {
    return (
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          {children}
        </table>
      </div>
    );
  },
  thead({ children }) {
    return <thead className="bg-slate-100 dark:bg-slate-800">{children}</thead>;
  },
  th({ children }) {
    return (
      <th className="px-3 py-2 text-left font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
        {children}
      </th>
    );
  },
  td({ children }) {
    return (
      <td className="px-3 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
        {children}
      </td>
    );
  },
};

export function MarkdownRenderer({ content, className = '' }: Props) {
  if (!content || !content.trim()) {
    return (
      <div className="text-center py-12 text-slate-400 dark:text-slate-500">
        <p className="text-sm italic">No content yet. Drop your materials in raw_materials/ and let me know!</p>
      </div>
    );
  }

  return (
    <div className={`markdown-body ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
