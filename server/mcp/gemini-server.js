#!/usr/bin/env node

/**
 * VibeForge Gemini MCP Server
 * 
 * Provides AI co-pilot functionality for strategy analysis, recommendations,
 * and multi-perspective insights using Google's Gemini API.
 * 
 * MCP Server Benefits:
 * - Real-time strategy analysis and recommendations
 * - Multi-perspective insights (Founder/Investor/Customer)
 * - Natural language query processing
 * - Context-aware suggestions during collaboration
 * - Reputation-based AI response quality
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js'
import { GoogleGenerativeAI } from '@google/generative-ai'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.VITE_GOOGLE_API_KEY

if (!GEMINI_API_KEY) {
  console.error('❌ GEMINI_API_KEY or VITE_GOOGLE_API_KEY environment variable is required')
  process.exit(1)
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

// Initialize MCP Server
const server = new Server(
  {
    name: 'vibeforge-gemini',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
)

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'analyze_strategy',
      description: 'Analyze a startup marketing strategy from multiple perspectives (Founder, Investor, Customer, AI). Returns insights, pain points, and recommendations.',
      inputSchema: {
        type: 'object',
        properties: {
          strategy: {
            type: 'string',
            description: 'The strategy content to analyze',
          },
          perspective: {
            type: 'string',
            enum: ['founder', 'investor', 'customer', 'ai', 'all'],
            description: 'Which perspective to analyze from',
            default: 'all',
          },
          context: {
            type: 'object',
            description: 'Additional context about the startup, market, or goals',
          },
        },
        required: ['strategy'],
      },
    },
    {
      name: 'generate_recommendations',
      description: 'Generate actionable recommendations to improve a strategy based on industry benchmarks and best practices.',
      inputSchema: {
        type: 'object',
        properties: {
          strategy: {
            type: 'string',
            description: 'The current strategy content',
          },
          focusArea: {
            type: 'string',
            description: 'Specific area to focus on (e.g., "pricing", "positioning", "acquisition")',
          },
          userReputation: {
            type: 'number',
            description: 'User reputation score (affects recommendation quality)',
            default: 0,
          },
        },
        required: ['strategy'],
      },
    },
    {
      name: 'compare_strategies',
      description: 'Compare multiple strategies and identify strengths, weaknesses, and unique differentiators.',
      inputSchema: {
        type: 'object',
        properties: {
          strategies: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                title: { type: 'string' },
                content: { type: 'string' },
              },
            },
            description: 'Array of strategies to compare',
          },
        },
        required: ['strategies'],
      },
    },
    {
      name: 'suggest_improvements',
      description: 'Provide real-time suggestions for improving a strategy as it\'s being written (for collaborative editing).',
      inputSchema: {
        type: 'object',
        properties: {
          currentContent: {
            type: 'string',
            description: 'Current strategy content',
          },
          recentChanges: {
            type: 'string',
            description: 'Recent edits or additions',
          },
          cursorPosition: {
            type: 'number',
            description: 'Current cursor position in the document',
          },
        },
        required: ['currentContent'],
      },
    },
    {
      name: 'extract_insights',
      description: 'Extract key insights, metrics, and actionable items from a strategy document.',
      inputSchema: {
        type: 'object',
        properties: {
          strategy: {
            type: 'string',
            description: 'Strategy content to analyze',
          },
          outputFormat: {
            type: 'string',
            enum: ['json', 'markdown', 'bullet'],
            default: 'json',
          },
        },
        required: ['strategy'],
      },
    },
    {
      name: 'validate_strategy',
      description: 'Validate a strategy against industry benchmarks and identify potential issues or gaps.',
      inputSchema: {
        type: 'object',
        properties: {
          strategy: {
            type: 'string',
            description: 'Strategy to validate',
          },
          industry: {
            type: 'string',
            description: 'Industry or vertical',
          },
          stage: {
            type: 'string',
            enum: ['idea', 'mvp', 'early', 'growth', 'scale'],
            description: 'Startup stage',
          },
        },
        required: ['strategy'],
      },
    },
  ],
}))

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params

  try {
    switch (name) {
      case 'analyze_strategy': {
        const perspective = args.perspective || 'all'
        const prompt = buildAnalysisPrompt(args.strategy, perspective, args.context)
        const result = await model.generateContent(prompt)
        const response = result.response
        const text = response.text()

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                analysis: text,
                perspective,
                timestamp: new Date().toISOString(),
              }),
            },
          ],
        }
      }

      case 'generate_recommendations': {
        const prompt = buildRecommendationsPrompt(
          args.strategy,
          args.focusArea,
          args.userReputation || 0
        )
        const result = await model.generateContent(prompt)
        const text = result.response.text()

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                recommendations: text,
                focusArea: args.focusArea || 'general',
                quality: args.userReputation > 1000 ? 'premium' : 'standard',
              }),
            },
          ],
        }
      }

      case 'compare_strategies': {
        const prompt = buildComparisonPrompt(args.strategies)
        const result = await model.generateContent(prompt)
        const text = result.response.text()

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                comparison: text,
                strategiesCount: args.strategies.length,
              }),
            },
          ],
        }
      }

      case 'suggest_improvements': {
        const prompt = buildSuggestionPrompt(
          args.currentContent,
          args.recentChanges,
          args.cursorPosition
        )
        const result = await model.generateContent(prompt)
        const text = result.response.text()

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                suggestions: text,
                context: 'real-time',
              }),
            },
          ],
        }
      }

      case 'extract_insights': {
        const prompt = buildInsightsPrompt(args.strategy, args.outputFormat)
        const result = await model.generateContent(prompt)
        const text = result.response.text()

        return {
          content: [
            {
              type: 'text',
              text: args.outputFormat === 'json' ? text : JSON.stringify({ insights: text }),
            },
          ],
        }
      }

      case 'validate_strategy': {
        const prompt = buildValidationPrompt(args.strategy, args.industry, args.stage)
        const result = await model.generateContent(prompt)
        const text = result.response.text()

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                validation: text,
                industry: args.industry,
                stage: args.stage,
              }),
            },
          ],
        }
      }

      default:
        throw new Error(`Unknown tool: ${name}`)
    }
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            error: error.message,
            tool: name,
          }),
        },
      ],
      isError: true,
    }
  }
})

// Prompt builders
function buildAnalysisPrompt(strategy, perspective, context) {
  const perspectivePrompts = {
    founder: 'Analyze this strategy from a founder\'s perspective. Focus on execution feasibility, resource requirements, and growth potential.',
    investor: 'Analyze this strategy from an investor\'s perspective. Focus on scalability, market opportunity, ROI, and risk assessment.',
    customer: 'Analyze this strategy from a customer\'s perspective. Focus on value proposition, pain points addressed, and user experience.',
    ai: 'Analyze this strategy using AI-powered insights. Focus on data-driven opportunities, optimization potential, and emerging trends.',
    all: 'Analyze this strategy from all perspectives (Founder, Investor, Customer, and AI). Provide comprehensive multi-perspective insights.',
  }

  return `You are an expert startup strategy analyst for VibeForge, a collaborative strategy platform.

${perspectivePrompts[perspective] || perspectivePrompts.all}

Strategy Content:
${strategy}

${context ? `Additional Context:\n${JSON.stringify(context, null, 2)}` : ''}

Provide:
1. Key strengths and opportunities
2. Potential weaknesses and risks
3. Specific, actionable recommendations
4. Industry benchmarks and comparisons
5. Next steps for improvement

Format your response as structured JSON with clear sections.`
}

function buildRecommendationsPrompt(strategy, focusArea, reputation) {
  const qualityLevel = reputation > 1000 ? 'premium' : 'standard'
  
  return `Generate actionable recommendations to improve this startup marketing strategy.

Strategy:
${strategy}

${focusArea ? `Focus Area: ${focusArea}` : 'General improvements across all areas'}

Quality Level: ${qualityLevel}
${reputation > 1000 ? 'Provide advanced, data-driven recommendations with industry insights.' : 'Provide practical, actionable recommendations.'}

Provide:
1. Top 3-5 priority recommendations
2. Implementation steps for each
3. Expected impact/outcomes
4. Resources or tools needed
5. Timeline estimates

Format as actionable, prioritized list.`
}

function buildComparisonPrompt(strategies) {
  const strategiesText = strategies
    .map((s, i) => `Strategy ${i + 1} (${s.title}):\n${s.content}`)
    .join('\n\n---\n\n')

  return `Compare these ${strategies.length} startup marketing strategies and identify:

1. Unique strengths of each
2. Common weaknesses
3. Best practices across strategies
4. Differentiators and positioning
5. Recommendations for each

Strategies:
${strategiesText}

Provide a comprehensive comparison analysis.`
}

function buildSuggestionPrompt(currentContent, recentChanges, cursorPosition) {
  return `Provide real-time suggestions for improving this strategy as it's being written.

Current Content:
${currentContent}

${recentChanges ? `Recent Changes:\n${recentChanges}` : ''}
${cursorPosition ? `Cursor Position: ${cursorPosition}` : ''}

Provide:
1. Immediate suggestions for the current section
2. Context-aware improvements
3. Missing elements to consider
4. Best practices for this part of the strategy

Keep suggestions concise and actionable for real-time collaboration.`
}

function buildInsightsPrompt(strategy, format) {
  return `Extract key insights from this startup marketing strategy.

Strategy:
${strategy}

Extract:
1. Key metrics and KPIs mentioned
2. Target audience and positioning
3. Marketing channels and tactics
4. Budget and resource requirements
5. Timeline and milestones
6. Success criteria
7. Risks and assumptions

Format: ${format === 'json' ? 'JSON' : format === 'markdown' ? 'Markdown' : 'Bullet points'}`
}

function buildValidationPrompt(strategy, industry, stage) {
  return `Validate this startup marketing strategy against industry benchmarks.

Strategy:
${strategy}

${industry ? `Industry: ${industry}` : ''}
${stage ? `Stage: ${stage}` : ''}

Validate:
1. Completeness (are all key areas covered?)
2. Industry alignment
3. Stage-appropriateness
4. Common pitfalls to avoid
5. Missing critical elements
6. Benchmark comparisons

Provide validation score (1-10) and detailed feedback.`
}

// List available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: 'vibeforge://strategies',
      name: 'All Strategies',
      description: 'Access all public strategies in VibeForge',
      mimeType: 'application/json',
    },
    {
      uri: 'vibeforge://insights',
      name: 'Strategy Insights',
      description: 'Aggregated insights from strategy analyses',
      mimeType: 'application/json',
    },
  ],
}))

// Read resources
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params

  // In a real implementation, fetch from database
  if (uri === 'vibeforge://strategies') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify({ message: 'Resource access via tRPC router' }),
        },
      ],
    }
  }

  throw new Error(`Unknown resource: ${uri}`)
})

// Start server
async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('🔥 VibeForge Gemini MCP Server running')
}

main().catch((error) => {
  console.error('Fatal error:', error)
  process.exit(1)
})

