import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { description, diagramType } = await request.json();

    if (!description) {
      return NextResponse.json(
        { error: 'Description is required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured' },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `You are an expert in creating Mermaid.js diagrams. Convert the following description into a valid Mermaid.js ${diagramType || 'flowchart'} diagram.

Description: ${description}

Important guidelines:
1. Generate ONLY the Mermaid.js diagram code, no explanations or markdown code blocks
2. Ensure the diagram follows Mermaid.js syntax correctly
3. Make the diagram clear, well-structured, and professional
4. Use appropriate diagram type: ${diagramType || 'flowchart TB'}
5. Include meaningful node labels and relationships
6. For flowcharts, use TB (top to bottom) or LR (left to right) orientation
7. For sequence diagrams, use proper participant declarations
8. For class diagrams, include proper relationships and attributes
9. Do not include \`\`\`mermaid or \`\`\` markers

Return only the raw Mermaid code starting with the diagram type declaration.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let mermaidCode = response.text();

    // Clean up the response
    mermaidCode = mermaidCode.replace(/```mermaid\n?/g, '').replace(/```\n?/g, '').trim();

    return NextResponse.json({ mermaidCode });
  } catch (error) {
    console.error('Error generating diagram:', error);
    return NextResponse.json(
      { error: 'Failed to generate diagram' },
      { status: 500 }
    );
  }
}
