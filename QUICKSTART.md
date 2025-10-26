# Quick Start Guide

Get your Designa AI Architecture Diagram Generator up and running in 5 minutes!

## Step 1: Get a Free Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key (it starts with "AIza...")

## Step 2: Set Up Your Environment

Create a `.env` file in the project root:

```bash
GEMINI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the API key you copied.

## Step 3: Install & Run

```bash
# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

## Step 4: Open in Browser

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Generate Your First Diagram

1. Select a diagram type (e.g., "Flowchart (Top to Bottom)")
2. Enter a description like:
   ```
   Create a flowchart for user login with username/password validation,
   successful login leading to dashboard, and failed login showing error
   ```
3. Click "Generate Diagram"
4. Watch your diagram appear in seconds!

## Export Options

Once your diagram is generated, you can:
- **Copy** the Mermaid code (clipboard icon)
- **Download as PNG** (download icon)
- **Download as SVG** (code icon)

## Example Descriptions to Try

### E-commerce Flow
```
Create a flowchart showing the user authentication flow in an e-commerce
platform with login, registration, and password reset
```

### Microservices
```
Design a sequence diagram showing communication between API Gateway,
User Service, Order Service, and Payment Service
```

### Database Schema
```
Create an ER diagram for a blog platform with Users, Posts, Comments,
and Tags tables with their relationships
```

## Troubleshooting

### "GEMINI_API_KEY is not configured"
- Make sure you created the `.env` file in the project root
- Verify your API key is correct
- Restart the development server after creating `.env`

### Diagram not rendering
- Check the browser console for errors
- Try a simpler description first
- Make sure you selected the correct diagram type

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your repo
4. Add environment variable: `GEMINI_API_KEY`
5. Click "Deploy"

Your app will be live in seconds!

## Need Help?

- Check the main [README.md](./README.md) for detailed documentation
- Review the [Mermaid.js docs](https://mermaid.js.org/) for diagram syntax
- Visit [Google AI Studio](https://ai.google.dev/) for API help

---

Happy diagramming! 🎨
