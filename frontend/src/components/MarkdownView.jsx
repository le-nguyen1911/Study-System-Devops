import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import mermaid from 'mermaid';
import { Copy, Check } from 'lucide-react';

mermaid.initialize({ startOnLoad: false, theme: 'default' });

export function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractHeadings(md) {
  if (!md) return [];
  const lines = md.split(/\r?\n/);
  const headings = [];
  let inFence = false;
  const counts = {};
  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (m) {
      const level = m[1].length;
      const raw = m[2].replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
      let slug = slugifyHeading(raw) || 'section';
      counts[slug] = (counts[slug] || 0) + 1;
      if (counts[slug] > 1) slug = `${slug}-${counts[slug]}`;
      headings.push({ level, text: raw, id: slug });
    }
  }
  return headings;
}

function getNodeText(children) {
  return React.Children.toArray(children)
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number') return String(child);
      if (React.isValidElement(child) && child.props?.children) return getNodeText(child.props.children);
      return '';
    })
    .join('');
}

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
  const slugCounts = {};
  const makeHeading = (Tag) => ({ children, ...props }) => {
    const text = getNodeText(children);
    let slug = slugifyHeading(text) || 'section';
    slugCounts[slug] = (slugCounts[slug] || 0) + 1;
    if (slugCounts[slug] > 1) slug = `${slug}-${slugCounts[slug]}`;
    return <Tag id={slug} {...props}>{children}</Tag>;
  };

  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          code: CodeBlock,
          h2: makeHeading('h2'),
          h3: makeHeading('h3'),
          table: ({ children, ...props }) => (
            <div className="table-scroll">
              <table {...props}>{children}</table>
            </div>
          ),
          img: ({ src, alt, ...props }) => (
            <img src={src} alt={alt || ''} loading="lazy" className="md-img" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
