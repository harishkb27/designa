# Designa - AI Architecture Diagram Generator

A production-ready AI-powered architecture diagram generator that turns plain English into professional diagrams. Built with Next.js, Gemini AI (free), and Mermaid.js, and freely hosted on Vercel.

![Designa](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=flat-square&logo=tailwind-css)

## Features

- **AI-Powered Generation**: Convert natural language descriptions into professional diagrams using Google's Gemini AI
- **Multiple Diagram Types**: Support for 10+ diagram types including:
  - Flowcharts (Top to Bottom, Left to Right)
  - Sequence Diagrams
  - Class Diagrams
  - ER Diagrams
  - State Diagrams
  - User Journey Maps
  - Gantt Charts
  - Pie Charts
  - Git Graphs
- **Export Options**: Download diagrams as PNG, SVG, or copy Mermaid code
- **Real-time Preview**: Instant diagram rendering with Mermaid.js
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Example Templates**: Quick-start templates for common use cases

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **AI**: Google Gemini AI (Free tier)
- **Diagrams**: Mermaid.js
- **Icons**: Lucide React
- **Export**: html-to-image

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A free Google Gemini API key

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd designa
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Get your free Gemini API key:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your API key

4. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your API key:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Select Diagram Type**: Choose from 10+ diagram types in the dropdown
2. **Describe Your Diagram**: Write a plain English description of what you want to visualize
3. **Generate**: Click the "Generate Diagram" button
4. **Export**: Download as PNG/SVG or copy the Mermaid code

### Example Descriptions

**E-commerce Flow:**
```
Create a flowchart showing the user authentication flow in an e-commerce
platform with login, registration, and password reset
```

**Microservices Architecture:**
```
Design a sequence diagram showing communication between API Gateway,
User Service, Order Service, and Payment Service
```

**Database Schema:**
```
Create an ER diagram for a blog platform with Users, Posts, Comments,
and Tags tables with their relationships
```

## Deployment on Vercel

1. Push your code to GitHub

2. Visit [Vercel](https://vercel.com) and sign in

3. Click "New Project" and import your repository

4. Add environment variable:
   - Key: `GEMINI_API_KEY`
   - Value: Your Gemini API key

5. Click "Deploy"

Your app will be live at `https://your-project.vercel.app`

## Project Structure

```
designa/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # Gemini AI API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── DiagramGenerator.tsx      # Main component
│   └── MermaidDiagram.tsx        # Mermaid renderer
├── lib/                          # Utility functions
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
└── tsconfig.json                 # TypeScript configuration
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

## Features in Detail

### AI-Powered Generation
Uses Google's Gemini AI (free tier) to understand natural language descriptions and generate appropriate Mermaid.js diagram syntax.

### Multiple Export Formats
- **PNG**: High-quality raster image (2x resolution)
- **SVG**: Vector format for scaling
- **Mermaid Code**: Copy the raw code for use elsewhere

### Responsive Design
Built with Tailwind CSS for a beautiful experience on all screen sizes, with automatic dark mode support.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC License

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Google Gemini AI](https://ai.google.dev/) - AI model
- [Mermaid.js](https://mermaid.js.org/) - Diagram rendering
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Vercel](https://vercel.com/) - Hosting

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Gemini AI, and Mermaid.js
