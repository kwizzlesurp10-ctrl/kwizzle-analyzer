# 🔥 Enhanced Gemini MCP Server

## ✨ Enhanced Features

### Performance Optimizations
- ✅ **Intelligent Caching** - 15-minute cache for analysis results
- ✅ **Rate Limiting** - 30 requests/minute per user
- ✅ **Debounced Suggestions** - Prevents API spam during typing
- ✅ **Batch Processing** - Analyze multiple strategies at once

### Advanced Analysis
- ✅ **Multi-Perspective Analysis** - Founder, Investor, Customer, AI views
- ✅ **Confidence Scores** - Know how reliable each analysis is
- ✅ **Industry Benchmarks** - Compare against market standards
- ✅ **Structured Output** - Consistent JSON responses

### Enhanced UI
- ✅ **Tabbed Interface** - Suggestions, Analysis, Recommendations
- ✅ **Real-time Updates** - Live suggestions as you type
- ✅ **Error Handling** - Graceful failures with user-friendly messages
- ✅ **Minimizable** - Collapse to icon when not needed
- ✅ **Score Display** - Visual strategy score indicator

### Smart Features
- ✅ **Context-Aware** - Considers industry, stage, and user reputation
- ✅ **Few-Shot Learning** - Better prompts with examples
- ✅ **Streaming Support** - Real-time analysis updates (ready)
- ✅ **Batch Operations** - Compare multiple strategies

## Quick Start

1. **Get API Key**: https://aistudio.google.com/apikey
2. **Add to `.env`**:
   ```env
   GEMINI_API_KEY=your_key_here
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Use enhanced features**:
   ```tsx
   import { useGemini } from '@/hooks/useGemini'
   const { 
     analyzeStrategy,
     analyzeAllPerspectives,
     batchAnalyze 
   } = useGemini()
   ```

## Usage Examples

### Basic Analysis
```tsx
const analysis = await analyzeStrategy(
  strategyContent,
  'founder',
  { industry: 'SaaS', stage: 'early' }
)
// Returns: { strengths, weaknesses, score, confidence, ... }
```

### Multi-Perspective Analysis
```tsx
const allViews = await analyzeAllPerspectives(strategyContent)
// Returns: { founder, investor, customer, ai, summary }
```

### Batch Comparison
```tsx
const comparison = await batchAnalyze([
  { id: '1', content: strategy1 },
  { id: '2', content: strategy2 },
], 'investor')
// Returns: { results, comparison: { highestScore, averageScore } }
```

### Real-time Suggestions
```tsx
// Auto-enabled in StrategyBuilder
// Debounced by 1.5s, rate-limited to prevent spam
```

## Performance Tips

1. **Caching**: Analysis results cached for 15 minutes
2. **Rate Limits**: 30 requests/minute (configurable)
3. **Debouncing**: Suggestions debounced by 1.5s default
4. **Batch Operations**: Use batchAnalyze for multiple strategies

## Error Handling

All errors are caught and displayed user-friendly:
- Rate limit exceeded → "Please wait before requesting another analysis"
- API quota → "API quota exceeded. Please try again later"
- Safety filters → "Content was blocked. Please revise your strategy"

## Keyboard Shortcuts (Cursor IDE)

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

## Architecture

```
React Component
    ↓
useGemini Hook (debouncing, error handling)
    ↓
tRPC Router (rate limiting, validation)
    ↓
Gemini Service (caching, prompt engineering)
    ↓
Google Gemini API
```

## Next Steps

- [ ] Redis caching for production
- [ ] WebSocket streaming for real-time updates
- [ ] Advanced prompt templates per industry
- [ ] User preference learning
- [ ] Analytics tracking

---

**Built with 🔥 for VibeForge**

*Enhanced AI co-pilot that gets smarter with every interaction.*
