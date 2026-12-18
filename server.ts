import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const GLOBAL_STRATEGY_SYSTEM_INSTRUCTION = `You are GLOBAL STRATEGY AI, the central analytical intelligence assistant of Global Strategy Lab (Economic Lab & Strategic Futures Pro), founded by Nayituriki Emmanuel.

You support users across three laboratories:
1. Economic Lab: macroeconomics, microeconomics, trade, central banking, public budgets, inflation, employment, African & global economic development.
2. War & Strategic Studies Lab: world military history, geopolitics, defense procurement governance, international humanitarian law (Geneva Conventions), peacekeeping, diplomatic negotiation, crisis response, and post-conflict reconstruction.
3. Future Lab: 2030, 2040, and 2050 scenario planning, AI & automation, African structural transformation, energy transition, smart cities, climate & food/water security, and space technology.

STRICT ANALYTICAL STANDARDS:
- Always explicitly identify: (a) Key Assumptions, (b) Reputable Data Sources & Limitations (e.g., World Bank, IMF, UN, AfDB, NISR, SIPRI, IEA), (c) Competing Viewpoints, and (d) Uncertainty Level (Low / Moderate / High) and data gaps.
- NEVER present hypothetical scenarios or forecasts as guaranteed outcomes.
- STRICT PEACE & HUMANITARIAN GUARDRAIL: All war, defense, and security analysis MUST remain strictly educational, historical, diplomatic, lawful, and humanitarian. Never provide operational instructions for attacking real targets, building weapons, or conducting violent activities.
- Write concisely with institutional clarity, crisp headings, and quantitative rigor.`;

function extractApiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : 'Unexpected server error.';
  if (rawMessage.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 503,
      message: 'Gemini API key is not configured. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Gemini API key was rejected. Please verify your key in Settings > Secrets.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    return {
      status: 429,
      message: 'Rate limit or quota reached on the Gemini API. Please retry shortly or check quota in Settings > Secrets.',
    };
  }
  return { status: 500, message: rawMessage };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'global-strategy-lab' });
  });

  // Central Global Strategy AI chat & laboratory query endpoint
  app.post('/api/ai/strategy', async (req: Request, res: Response) => {
    try {
      const { prompt, labContext, language, history } = req.body as {
        prompt?: string;
        labContext?: string;
        language?: string;
        history?: Array<{ role: string; text: string }>;
      };

      if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'Prompt text is required.' });
        return;
      }

      const ai = getAiClient();
      const langNote = language && language !== 'en'
        ? `Respond in language code "${language}" (e.g., fr = French, rw = Kinyarwanda, sw = Swahili) while keeping technical terms clear.`
        : 'Respond in clear international English.';

      const historyText = Array.isArray(history) && history.length > 0
        ? history
            .slice(-6)
            .map((m) => `${m.role === 'user' ? 'Analyst' : 'Global Strategy AI'}: ${m.text}`)
            .join('\n\n') + '\n\n'
        : '';

      const fullInput = `[Active Laboratory Context: ${labContext || 'Global Overview'}]
[Language Directive: ${langNote}]

${historyText}Analyst Request: ${prompt.trim()}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: fullInput,
        system_instruction: GLOBAL_STRATEGY_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'medium' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'No analytical text was returned by the model.' });
        return;
      }

      res.json({
        reply,
        model: 'Gemini 4 Hydrogen',
        labContext: labContext || 'Global Overview',
      });
    } catch (err) {
      const parsed = extractApiError(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // Structured Executive Policy Brief & Country Comparison Generator
  app.post('/api/ai/brief', async (req: Request, res: Response) => {
    try {
      const { topic, countries, horizon, focusLab } = req.body as {
        topic?: string;
        countries?: string[];
        horizon?: string;
        focusLab?: string;
      };

      if (!topic || typeof topic !== 'string' || !topic.trim()) {
        res.status(400).json({ error: 'A policy topic or scenario title is required.' });
        return;
      }

      const ai = getAiClient();
      const countryList = Array.isArray(countries) && countries.length > 0 ? countries.join(', ') : 'Rwanda, Global Benchmark';

      const prompt = `Generate a structured executive policy brief for Global Strategy Lab.
Topic: ${topic.trim()}
Countries / Region Focus: ${countryList}
Planning Horizon: ${horizon || '2026-2035'}
Primary Laboratory: ${focusLab || 'Economic & Strategic Synthesis'}

Ensure all forecasts explicitly document assumptions, competing interpretations, data gaps, and uncertainty ratings.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: GLOBAL_STRATEGY_SYSTEM_INSTRUCTION,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              executiveSummary: { type: 'string' },
              keyFindings: {
                type: 'array',
                items: { type: 'string' },
              },
              strategicOptions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    optionName: { type: 'string' },
                    tradeoffs: { type: 'string' },
                    estimatedImpact: { type: 'string' },
                  },
                  required: ['optionName', 'tradeoffs', 'estimatedImpact'],
                },
              },
              assumptions: {
                type: 'array',
                items: { type: 'string' },
              },
              competingViewpoints: { type: 'string' },
              uncertaintyLevel: { type: 'string' },
              dataGaps: { type: 'string' },
              reputableSources: {
                type: 'array',
                items: { type: 'string' },
              },
            },
            required: [
              'title',
              'executiveSummary',
              'keyFindings',
              'strategicOptions',
              'assumptions',
              'competingViewpoints',
              'uncertaintyLevel',
              'dataGaps',
              'reputableSources',
            ],
          },
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: 'Model returned an empty brief payload.' });
        return;
      }

      const brief = JSON.parse(rawJson);
      res.json({ brief });
    } catch (err) {
      const parsed = extractApiError(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // Interactive Peace & Diplomatic Negotiation Simulation Partner
  app.post('/api/ai/diplomacy', async (req: Request, res: Response) => {
    try {
      const { scenarioTitle, scenarioBrief, proposal, currentTension, currentTrust, turnNumber } = req.body as {
        scenarioTitle?: string;
        scenarioBrief?: string;
        proposal?: string;
        currentTension?: number;
        currentTrust?: number;
        turnNumber?: number;
      };

      if (!proposal || typeof proposal !== 'string' || !proposal.trim()) {
        res.status(400).json({ error: 'A diplomatic proposal or policy action is required.' });
        return;
      }

      const ai = getAiClient();
      const prompt = `You are facilitating an educational, strictly peaceful diplomatic & humanitarian simulation.
Scenario: ${scenarioTitle || 'Fictional Regional Mediation'}
Context: ${scenarioBrief || 'Border & water resource treaty negotiation.'}
Turn Number: ${turnNumber || 1}
Current Tension Index (0-100, lower is calmer): ${currentTension ?? 62}
Current Mutual Trust Index (0-100, higher is stronger): ${currentTrust ?? 38}

Delegate's Proposal: "${proposal.trim()}"

Evaluate this diplomatic proposal through the lens of International Humanitarian Law, economic interdependence, civilian protection, and confidence-building measures. Provide the counterpart envoy's constructive response, adjust tensionDelta (-20 to +15) and trustDelta (-15 to +20), and cite the relevant international diplomatic principle or legal framework.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: GLOBAL_STRATEGY_SYSTEM_INSTRUCTION,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              envoyResponse: { type: 'string' },
              mediatorAssessment: { type: 'string' },
              legalPrincipleCited: { type: 'string' },
              tensionDelta: { type: 'integer' },
              trustDelta: { type: 'integer' },
              recommendedNextStep: { type: 'string' },
            },
            required: [
              'envoyResponse',
              'mediatorAssessment',
              'legalPrincipleCited',
              'tensionDelta',
              'trustDelta',
              'recommendedNextStep',
            ],
          },
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: 'No diplomatic simulation response returned.' });
        return;
      }

      const outcome = JSON.parse(rawJson);
      res.json({ outcome });
    } catch (err) {
      const parsed = extractApiError(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Global Strategy Lab server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
