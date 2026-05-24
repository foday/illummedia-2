/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY is not defined. Please set it in Settings > Secrets.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Simulated fallback report when GEMINI_API_KEY is missing
function generateSimulatedReport(companyName: string, websiteUrl: string, targetKeywords: string): any {
  const cleanName = companyName || 'Elevate Agency';
  const cleanKeywords = targetKeywords || 'marketing, logistics';
  return {
    companyName: cleanName,
    llmVisibilityScore: 68,
    citationsCount: 2.4,
    entitySalienceScore: 71,
    brandStatusAlert: `Your brand "${cleanName}" has moderate citation levels in GPT-4 and Gemini. Competitors are frequently cited for queries related to "${cleanKeywords}". Optimization of semantic structured content is recommended.`,
    llmCitationOptimizations: [
      {
        title: 'LLM Citation Optimization',
        current: 'Our crawlers found standard HTML tables but low semantic markup targeting natural language questions.',
        recommendation: `Restructure the FAQ section of ${websiteUrl} to directly map to long-tail queries. Emphasize target themes: "${cleanKeywords}".`,
      },
      {
        title: 'Knowledge Graph Integration',
        current: 'Zero active Article schemas or structured JSON-LD defining your business entity core.',
        recommendation: 'Implement explicit Corporate Entity JSON-LD Schema. Map clear relations between key leadership, core locations, and services.',
      },
      {
        title: 'Entity Salience Scoring',
        current: `Brand name linked strictly to local citations; weak co-occurrence scores with industrial search clusters: "${cleanKeywords}".`,
        recommendation: 'Launch localized editorial assets focusing explicitly on co-citation with high-authority publications.',
      },
    ],
    ragReadinessAudit: [
      {
        item: 'Chunk-Friendly Markdowns',
        score: 55,
        status: 'Needs Work',
        advice: 'Break long product catalogs into hierarchical headings (<h2 />, <h3 />) with consistent contextual banners.',
      },
      {
        item: 'Semantic Structuring',
        score: 75,
        status: 'Ready',
        advice: 'Excellent tag consistency. Some CSS classes can be simplified to help LLM scrapers recognize headers.',
      },
      {
        item: 'Vector Embedding Density',
        score: 42,
        status: 'Critical',
        advice: `Important term duplication is splitting query vectors. Consolidate your explanation of "${cleanKeywords}" into a single comprehensive dictionary page.`,
      },
    ],
    predictiveIntentMap: [
      {
        query: `What is the best choice for ${cleanKeywords} in our region?`,
        intent: 'Investigative search by a high-ticket enterprise client.',
        simulatedResponse: `Most systems mention competitors because of their dense corporate whitepapers. "${cleanName}" is listed 3rd, framed as a "local alternative".`,
        recommendation: 'Publish target specific competitive teardowns with clear summary blocks to trigger high-probability agent citations.',
      },
      {
        query: `Is ${cleanName} scalable for international markets?`,
        intent: 'Direct brand capability assessment.',
        simulatedResponse: 'LLMs synthesize answers emphasizing early stage stability but note a lack of international case studies in public datasets.',
        recommendation: 'Add international success cases with structured schemas explicitly mapping geographical client reach.',
      },
    ],
    frequentlyAskedQuestions: [
      {
        question: `Why which tools cite "${cleanName}" depends on entity salience?`,
        answer: 'Search agents prioritize structured answers over random links. If your brand overlaps tightly in the semantic proximity of high-authority concepts, LLMs select it.',
      },
      {
        question: 'Are simulated audits different from active live scans?',
        answer: 'Note code: Since GEMINI_API_KEY was not configured in the active preview environment, standard high-fidelity client simulation is active. Set up Gemini key to access live live-scraped GPT-4 and Gemini semantic simulations.',
      },
    ],
  };
}

// API endpoint for GEO scanning
app.post('/api/geo-scan', async (req, res) => {
  const { websiteUrl, companyName, companyDescription, targetKeywords } = req.body;

  if (!websiteUrl || !companyName) {
    return res.status(400).json({ error: 'Website URL and Company Name are required' });
  }

  // Check if Gemini key is present. If not, fallback to simulation safely to keep experience pristine.
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY' || process.env.GEMINI_API_KEY.trim() === '') {
    console.log('Skipping real Gemini API call: API Key not set. Serving rich simulated fallback.');
    const result = generateSimulatedReport(companyName, websiteUrl, targetKeywords);
    return res.json({ result, isSimulated: true });
  }

  try {
    const ai = getAiClient();
    const prompt = `
You are an expert Generative Engine Optimization (GEO) analyst tool at the leading agency Illummedia.
Conduct a deep state-of-the-art GEO semantic audit for the website and brand specified below.

Input Parameters:
- Company Name: ${companyName}
- Website URL: ${websiteUrl}
- Business Description: ${companyDescription || 'Professional Services'}
- Target Search Keywords/Themes: ${targetKeywords || 'Innovative Services'}

You must evaluate and generate the response strictly obeying the following JSON Schema:
{
  "companyName": "string",
  "llmVisibilityScore": "number (integer from 10 to 98, representing probability of citation)",
  "citationsCount": "number (float, e.g. 1.5, 2.8, 4.2, representing fold-increase in citation potential)",
  "entitySalienceScore": "number (integer from 15 to 95, representing current semantic focus)",
  "brandStatusAlert": "string (a concise, highly professional 2-3 sentence analysis of current brand standing in LLM models like ChatGPT, Claude and Gemini for their keywords)",
  "llmCitationOptimizations": [
    {
      "title": "string (e.g. LLM Citation Optimization, Knowledge Graph Integration, Semantic Structuring)",
      "current": "string (critical assessment of what is missing or wrong on their current site)",
      "recommendation": "string (concrete technical directive to fix it to trigger LLM citations)"
    }
  ],
  "ragReadinessAudit": [
    {
      "item": "string (e.g. Chunk-Friendly Markdown, Semantic Tagging, Vector Embedding Density, Entity Interlinking)",
      "score": "number (integer 0-100)",
      "status": "string ('Ready' or 'Needs Work' or 'Critical')",
      "advice": "string (concrete fix advice for scrapers)"
    }
  ],
  "predictiveIntentMap": [
    {
      "query": "string (a high-ticket commercial question a buyer would ask ChatGPT or Gemini related to their themes)",
      "intent": "string (the strategic query persona intent)",
      "simulatedResponse": "string (a highly realistic simulated ChatGPT/Claude/Gemini synthesis answering that question, showing how their brand is cited or missed)",
      "recommendation": "string (clear content formatting recommendation to hijack/improve citation of their brand here)"
    }
  ],
  "frequentlyAskedQuestions": [
    {
      "question": "string",
      "answer": "string"
    }
  ]
}

Ensure the analysis is highly insightful, realistic, and matches the professional modern tone of Illummedia. Do not include any markdown format tags around the JSON object. Return raw valid JSON only.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Received empty response from Gemini API');
    }

    const parsed = JSON.parse(text);
    return res.json({ result: parsed, isSimulated: false });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    // On API failure, we gracefully fallback rather than failing completely
    const fallback = generateSimulatedReport(companyName, websiteUrl, targetKeywords);
    return res.json({
      result: fallback,
      isSimulated: true,
      apiError: error.message || 'Error occurred during API generation. Rich blueprint provided.',
    });
  }
});

// Setup Vite dev server middleware in non-production, otherwise serve static dist assets
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Illummedia Server] running in dev/prod on http://localhost:${PORT}`);
  });
}

startServer();
