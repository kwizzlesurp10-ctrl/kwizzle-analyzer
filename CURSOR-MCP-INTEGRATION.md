# 🚀 Cursor IDE MCP Integration Guide

Quick guide to integrate the Gemini MCP server with Cursor IDE.

## ✅ Prerequisites

1. **Dependencies Installed**
   ```bash
   npm install
   ```

2. **Environment Variable Set**
   ```bash
   # Set GEMINI_API_KEY in your environment
   export GEMINI_API_KEY=your_api_key_here  # Linux/Mac
   # or
   $env:GEMINI_API_KEY="your_api_key_here"  # PowerShell
   ```

3. **Verify Setup**
   ```bash
   npm run mcp:verify
   ```

## 🔧 Integration Steps

### Method 1: Automatic Detection (Recommended)

Cursor IDE automatically detects `mcp-server.json` in your workspace root. The configuration is already set up:

```json
{
  "mcpServers": {
    "gemini-vibeforge": {
      "command": "node",
      "args": ["./server/mcp/gemini-server.js"],
      "env": {
        "GEMINI_API_KEY": "${GEMINI_API_KEY}",
        "NODE_ENV": "production"
      }
    }
  }
}
```

**Steps:**
1. Ensure `mcp-server.json` is in your workspace root ✅ (Already done)
2. Restart Cursor IDE
3. Cursor will automatically load the MCP server

### Method 2: Manual Configuration

If automatic detection doesn't work:

1. Open Cursor Settings (`Ctrl+,` or `Cmd+,`)
2. Navigate to **"MCP Servers"** section
3. Click **"Edit in settings.json"**
4. Add the configuration:

```json
{
  "mcpServers": {
    "gemini-vibeforge": {
      "command": "node",
      "args": ["${workspaceFolder}/server/mcp/gemini-server.js"],
      "env": {
        "GEMINI_API_KEY": "${env:GEMINI_API_KEY}",
        "NODE_ENV": "production"
      }
    }
  }
}
```

5. Save and restart Cursor

## 🧪 Testing the Integration

### Test 1: Verify Configuration
```bash
npm run mcp:verify
```

### Test 2: Test Server Startup
```bash
npm run mcp:test
```

You should see:
```
🔥 VibeForge Gemini MCP Server running
```

### Test 3: Check Cursor Connection

1. Open Cursor IDE
2. Check the status bar for MCP server connection indicator
3. Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
4. Look for MCP-related commands

## 🛠️ Available MCP Tools

Once integrated, you can use these tools in Cursor:

1. **`analyze_strategy`** - Multi-perspective strategy analysis
2. **`generate_recommendations`** - Actionable improvement suggestions  
3. **`compare_strategies`** - Compare multiple strategies
4. **`suggest_improvements`** - Real-time editing suggestions
5. **`extract_insights`** - Extract key metrics and insights
6. **`validate_strategy`** - Validate against benchmarks

## 📝 Usage Examples

### In Cursor Chat

You can now ask Cursor to use MCP tools:

```
@mcp analyze_strategy "Our strategy focuses on..."
```

Or use natural language:
```
Use the MCP server to analyze this strategy from an investor perspective
```

### Via Keyboard Shortcuts

Add to your Cursor keybindings (`keybindings.json`):

```json
{
  "key": "ctrl+shift+g",
  "command": "mcp.invoke",
  "args": {
    "server": "gemini-vibeforge",
    "tool": "analyze_strategy"
  }
}
```

## 🔍 Troubleshooting

### Server Not Starting

1. **Check API Key**
   ```bash
   echo $GEMINI_API_KEY  # Linux/Mac
   $env:GEMINI_API_KEY   # PowerShell
   ```

2. **Verify Server File**
   ```bash
   node --check server/mcp/gemini-server.js
   ```

3. **Check Dependencies**
   ```bash
   npm list @modelcontextprotocol/sdk @google/generative-ai
   ```

### Cursor Not Detecting Server

1. **Restart Cursor** - Required after configuration changes
2. **Check Logs** - View Cursor output panel for MCP errors
3. **Verify Path** - Ensure `server/mcp/gemini-server.js` exists
4. **Check Permissions** - Ensure Node.js can execute the file

### Environment Variable Issues

If `${GEMINI_API_KEY}` isn't resolving:

1. Use absolute path in `mcp-server.json`:
   ```json
   "env": {
     "GEMINI_API_KEY": "your_actual_key_here"
   }
   ```
   ⚠️ **Warning**: Don't commit API keys to version control!

2. Or set it globally in your shell profile:
   ```bash
   # ~/.bashrc or ~/.zshrc
   export GEMINI_API_KEY=your_key_here
   ```

## 📚 Additional Resources

- [MCP Protocol Documentation](https://modelcontextprotocol.io)
- [Cursor MCP Integration](https://cursor.sh/docs/mcp)
- [Gemini API Documentation](https://ai.google.dev/docs)

## ✅ Verification Checklist

- [x] `mcp-server.json` exists in workspace root ✅
- [x] `server/mcp/gemini-server.js` exists and is executable ✅
- [x] Dependencies installed (`@modelcontextprotocol/sdk`, `@google/generative-ai`) ✅
- [x] `GEMINI_API_KEY` environment variable is set ✅
- [x] `npm run mcp:verify` passes all checks ✅
- [ ] Cursor IDE restarted after configuration (Required for activation)
- [ ] MCP server appears in Cursor's MCP servers list

**Quick Verification:**
```bash
npm run mcp:verify
```

This will check all prerequisites and confirm integration status.

## 📊 Integration Status

For current integration status and verification results, see [MCP-INTEGRATION-STATUS.md](./MCP-INTEGRATION-STATUS.md).

---

**Need Help?** Check the [MCP-SETUP.md](./MCP-SETUP.md) for detailed setup instructions.

