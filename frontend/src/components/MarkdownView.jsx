import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import mermaid from 'mermaid';
import { Copy, Check } from 'lucide-react';

mermaid.initialize({ startOnLoad: false, theme: 'default' });

function MermaidBlock({ chart }) {
  const ref = useRef(null);
  useEffect(() => {
    let active = true;
    const id = 'mmd-' + Math.random().toString(36).slice(2, 9);
    mermaid.render(id, chart).then(({ svg }) => {
      if (active && ref.current) {
        ref.current.innerHTML = svg;
      }
    }).catch(() => {
      if (active && ref.current) {
        ref.current.textContent = chart;
      }
    });
    return () => { active = false; };
  }, [chart]);
  return <div ref={ref} style={{ overflowX: 'auto', margin: '0.75rem 0' }} />;
}

function CodeBlock({ className, children, ...props }) {
  const [copied, setCopied] = useState(false);
  const text = String(children).replace(/\n$/, '');
  const match = /language-(\w+)/.exec(className || '');
  const lang = match ? match[1] : '';

  if (lang === 'mermaid') {
    return <MermaidBlock chart={text} />;
  }

  const isBlock = Boolean(className) || text.includes('\n');
  if (!isBlock) {
    return <code className={className} {...props}>{children}</code>;
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={handleCopy}
        className="btn btn-sm no-print"
        style={{ position: 'absolute', top: '8px', right: '8px', zIndex: 2 }}
        title="Copy code"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre>
        <code className={className} {...props}>{children}</code>
      </pre>
    </div>
  );
}

export default function MarkdownView({ content }) {
  if (!content) return null;
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{ code: CodeBlock }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
