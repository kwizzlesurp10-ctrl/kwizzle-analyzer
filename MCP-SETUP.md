# 🔥 Gemini MCP Server Setup for VibeForge

## What is MCP?

Model Context Protocol (MCP) enables AI assistants to interact with external tools and services. For VibeForge, the Gemini MCP server provides:

- **Real-time strategy analysis** from multiple perspectives
- **AI co-pilot functionality** during collaborative editing
- **Intelligent recommendations** based on industry benchmarks
- **Natural language query processing** for strategy insights
- **Context-aware suggestions** that improve with user reputation

## Benefits to VibeForge Operations

### 1. **Enhanced Strategy Analysis**
- Multi-perspective insights (Founder/Investor/Customer/AI)
- Real-time validation against industry benchmarks
- Risk assessment and opportunity identification

### 2. **Collaborative AI Co-Pilot**
- Live suggestions as users type
- Context-aware recommendations
- Reputation-based response quality

### 3. **Intelligent Operations**
- Automated strategy comparison
- Insight extraction and summarization
- Performance optimization suggestions

### 4. **Scalable AI Processing**
- MCP server handles heavy AI workloads
- Reduces frontend load
- Enables advanced features without client-side complexity

## Setup Instructions

### Step 1: Install Dependencies

```bash
npm install @google/generative-ai @modelcontextprotocol/sdk
```

### Step 2: Configure Environment

Add to your `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from: https://aistudio.google.com/apikey

### Step 3: Start MCP Server

**Option A: Standalone MCP Server (Recommended)**

```bash
# Make server executable
chmod +x server/mcp/gemini-server.js

# Run MCP server
node server/mcp/gemini-server.js
```

**Option B: Integrated with tRPC (Current Implementation)**

The Gemini service is already integrated via tRPC routers. No separate server needed!

### Step 4: Use in Cursor IDE

1. Open Cursor Settings
2. Navigate to "MCP Servers"
3. Add configuration:

```json
{
  "mcpServers": {
    "vibeforge-gemini": {
      "command": "node",
      "args": ["./server/mcp/gemini-server.js"],
      "env": {
        "GEMINI_API_KEY": "${GEMINI_API_KEY}"
      }
    }
  }
}
```

### Step 5: Keyboard Shortcuts (Cursor IDE)

Add to your Cursor keybindings:

```json
{
  "key": "cmd+shift+g",
  "command": "mcp.invoke",
  "args": {
    "server": "vibeforge-gemini",
    "tool": "analyze_strategy"
  }
}
```

## Usage Examples

### In React Components

```tsx
import { useGemini } from '@/hooks/useGemini'

function StrategyEditor() {
  const { analyzeStrategy, getSuggestions } = useGemini()
  
  const handleAnalyze = async () => {
    const analysis = await analyzeStrategy(
      strategyContent,
      'founder',
      { industry: 'SaaS', stage: 'early' }
    )
    console.log(analysis)
  }
  
  return <button onClick={handleAnalyze}>Analyze</button>
}
```

### Via tRPC

```typescript
// Client-side
const analysis = await trpc.gemini.analyze.mutate({
  strategy: strategyContent,
  perspective: 'investor',
  context: { industry: 'fintech' }
})

// Get real-time suggestions
const suggestions = await trpc.gemini.suggest.mutate({
  currentContent: content,
  recentChanges: newText,
  cursorPosition: 150
})
```

### Direct MCP Server Call

```bash
# Using MCP CLI (if installed)
mcp invoke vibeforge-gemini analyze_strategy '{
  "strategy": "Our strategy focuses on...",
  "perspective": "all"
}'
```

## Available MCP Tools

1. **`analyze_strategy`** - Multi-perspective strategy analysis
2. **`generate_recommendations`** - Actionable improvement suggestions
3. **`compare_strategies`** - Compare multiple strategies
4. **`suggest_improvements`** - Real-time editing suggestions
5. **`extract_insights`** - Extract key metrics and insights
6. **`validate_strategy`** - Validate against benchmarks

## Architecture

```
┌─────────────────┐
│   React Client  │
│  (useGemini)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   tRPC Router   │
│  (gemini.ts)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Gemini Service  │
│  (gemini.ts)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Google Gemini  │
│      API        │
└─────────────────┘

Optional MCP Server Path:
┌─────────────────┐
│  MCP Server     │
│ (gemini-server) │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Google Gemini  │
│      API        │
└─────────────────┘
```

## Performance Considerations

- **Rate Limiting**: Gemini API has rate limits. Consider caching responses.
- **Cost Optimization**: Use reputation-based quality levels to optimize API calls.
- **Async Processing**: Heavy analyses can be queued and processed asynchronously.
- **Caching**: Cache analysis results for unchanged strategies.

## Troubleshooting

### MCP Server Not Starting

```bash
# Check API key
echo $GEMINI_API_KEY

# Test Gemini API directly
node -e "const { GoogleGenerativeAI } = require('@google/generative-ai'); const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY); console.log('API Key valid:', !!genAI)"
```

### Integration Issues

- Ensure `@google/generative-ai` is installed
- Check environment variables are loaded
- Verify tRPC router is registered in `server/router.ts`

### Cursor IDE Integration

- Restart Cursor after adding MCP server config
- Check Cursor logs for MCP connection errors
- Verify keyboard shortcuts are properly configured

## Next Steps

1. **Add WebSocket Support**: Real-time streaming of AI suggestions
2. **Implement Caching**: Cache analysis results in Redis
3. **Add Rate Limiting**: Protect against API abuse
4. **Enhance Prompts**: Fine-tune prompts for better results
5. **Add Analytics**: Track AI usage and effectiveness

---

**Built with 🔥 for VibeForge**

*The AI co-pilot that makes strategy building collaborative and intelligent.*

