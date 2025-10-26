'use client';

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  code: string;
  onRender?: () => void;
}

export default function MermaidDiagram({ code, onRender }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const idRef = useRef<string>(`mermaid-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'Arial, sans-serif',
    });
  }, []);

  useEffect(() => {
    if (!code || !containerRef.current) return;

    const renderDiagram = async () => {
      try {
        const { svg } = await mermaid.render(idRef.current, code);
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
          onRender?.();
        }
      } catch (error) {
        console.error('Mermaid rendering error:', error);
        if (containerRef.current) {
          containerRef.current.innerHTML = `
            <div class="text-red-600 p-4 border border-red-300 rounded bg-red-50">
              <strong>Error rendering diagram:</strong>
              <pre class="mt-2 text-sm">${error instanceof Error ? error.message : 'Unknown error'}</pre>
            </div>
          `;
        }
      }
    };

    renderDiagram();
  }, [code, onRender]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center p-4 overflow-auto"
    />
  );
}
