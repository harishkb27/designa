'use client';

import { useState, useRef } from 'react';
import MermaidDiagram from './MermaidDiagram';
import { toPng, toSvg } from 'html-to-image';
import { Download, FileCode, Sparkles, Copy, Check, Loader2 } from 'lucide-react';

const DIAGRAM_TYPES = [
  { value: 'flowchart TB', label: 'Flowchart (Top to Bottom)' },
  { value: 'flowchart LR', label: 'Flowchart (Left to Right)' },
  { value: 'sequenceDiagram', label: 'Sequence Diagram' },
  { value: 'classDiagram', label: 'Class Diagram' },
  { value: 'erDiagram', label: 'ER Diagram' },
  { value: 'stateDiagram-v2', label: 'State Diagram' },
  { value: 'journey', label: 'User Journey' },
  { value: 'gantt', label: 'Gantt Chart' },
  { value: 'pie', label: 'Pie Chart' },
  { value: 'gitGraph', label: 'Git Graph' },
];

const EXAMPLES = [
  {
    title: 'E-commerce System',
    description: 'Create a flowchart showing the user authentication flow in an e-commerce platform with login, registration, and password reset'
  },
  {
    title: 'Microservices Architecture',
    description: 'Design a sequence diagram showing communication between API Gateway, User Service, Order Service, and Payment Service'
  },
  {
    title: 'Database Schema',
    description: 'Create an ER diagram for a blog platform with Users, Posts, Comments, and Tags tables with their relationships'
  },
];

export default function DiagramGenerator() {
  const [description, setDescription] = useState('');
  const [diagramType, setDiagramType] = useState('flowchart TB');
  const [mermaidCode, setMermaidCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const diagramRef = useRef<HTMLDivElement>(null);

  const generateDiagram = async () => {
    if (!description.trim()) {
      setError('Please enter a description');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, diagramType }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate diagram');
      }

      setMermaidCode(data.mermaidCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const exportAsPNG = async () => {
    if (!diagramRef.current) return;

    try {
      const svgElement = diagramRef.current.querySelector('svg');
      if (!svgElement) return;

      const dataUrl = await toPng(svgElement as unknown as HTMLElement, {
        backgroundColor: '#ffffff',
        pixelRatio: 2,
      });

      const link = document.createElement('a');
      link.download = 'diagram.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error exporting PNG:', err);
      setError('Failed to export as PNG');
    }
  };

  const exportAsSVG = async () => {
    if (!diagramRef.current) return;

    try {
      const svgElement = diagramRef.current.querySelector('svg');
      if (!svgElement) return;

      const dataUrl = await toSvg(svgElement as unknown as HTMLElement);
      const link = document.createElement('a');
      link.download = 'diagram.svg';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error exporting SVG:', err);
      setError('Failed to export as SVG');
    }
  };

  const copyMermaidCode = () => {
    navigator.clipboard.writeText(mermaidCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadExample = (example: typeof EXAMPLES[0]) => {
    setDescription(example.description);
    setError('');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-3 flex items-center justify-center gap-3">
          <Sparkles className="w-10 h-10 text-blue-600" />
          Designa
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          AI-Powered Architecture Diagram Generator
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Turn plain English into professional diagrams instantly
        </p>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">
              Describe Your Diagram
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Diagram Type
                </label>
                <select
                  value={diagramType}
                  onChange={(e) => setDiagramType(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {DIAGRAM_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your architecture, system flow, or data model in plain English..."
                  className="w-full h-40 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <button
                onClick={generateDiagram}
                disabled={loading || !description.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Diagram
                  </>
                )}
              </button>

              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Examples */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
              Try an Example
            </h3>
            <div className="space-y-2">
              {EXAMPLES.map((example, idx) => (
                <button
                  key={idx}
                  onClick={() => loadExample(example)}
                  className="w-full text-left px-4 py-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors"
                >
                  <div className="font-medium text-slate-800 dark:text-white text-sm">
                    {example.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {example.description.substring(0, 80)}...
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
                Generated Diagram
              </h2>
              {mermaidCode && (
                <div className="flex gap-2">
                  <button
                    onClick={copyMermaidCode}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title="Copy Mermaid code"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Copy className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    )}
                  </button>
                  <button
                    onClick={exportAsPNG}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title="Export as PNG"
                  >
                    <Download className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </button>
                  <button
                    onClick={exportAsSVG}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title="Export as SVG"
                  >
                    <FileCode className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            <div
              ref={diagramRef}
              className="min-h-[400px] bg-slate-50 dark:bg-slate-900 rounded-lg border-2 border-slate-200 dark:border-slate-700 overflow-auto"
            >
              {mermaidCode ? (
                <MermaidDiagram code={mermaidCode} />
              ) : (
                <div className="h-[400px] flex items-center justify-center text-slate-400 dark:text-slate-500">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Your diagram will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Code Section */}
          {mermaidCode && (
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
                Mermaid Code
              </h3>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
                <code>{mermaidCode}</code>
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>Powered by Gemini AI & Mermaid.js</p>
        <p className="mt-1">Built with Next.js & Tailwind CSS</p>
      </div>
    </div>
  );
}
