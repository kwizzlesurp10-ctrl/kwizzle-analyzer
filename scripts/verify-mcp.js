#!/usr/bin/env node

/**
 * MCP Server Integration Verification Script
 * 
 * Verifies that the Gemini MCP server is properly configured and can be integrated
 * with Cursor IDE.
 */

import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const workspaceRoot = join(__dirname, '..')

console.log('🔍 Verifying MCP Server Integration...\n')

// Check 1: Verify mcp-server.json exists
console.log('1. Checking mcp-server.json configuration...')
try {
  const mcpConfigPath = join(workspaceRoot, 'mcp-server.json')
  const mcpConfig = JSON.parse(readFileSync(mcpConfigPath, 'utf-8'))
  
  if (!mcpConfig.mcpServers || !mcpConfig.mcpServers['gemini-vibeforge']) {
    console.error('   ❌ gemini-vibeforge server not found in configuration')
    process.exit(1)
  }
  
  const serverConfig = mcpConfig.mcpServers['gemini-vibeforge']
  console.log('   ✅ mcp-server.json found')
  console.log(`   ✅ Server identifier: gemini-vibeforge`)
  console.log(`   ✅ Command: ${serverConfig.command}`)
  console.log(`   ✅ Script: ${serverConfig.args[0]}`)
} catch (error) {
  console.error(`   ❌ Error reading mcp-server.json: ${error.message}`)
  process.exit(1)
}

// Check 2: Verify server file exists
console.log('\n2. Checking server file...')
try {
  const { existsSync } = await import('fs')
  const serverPath = join(workspaceRoot, 'server', 'mcp', 'gemini-server.js')
  if (!existsSync(serverPath)) {
    console.error(`   ❌ Server file not found: ${serverPath}`)
    process.exit(1)
  }
  console.log(`   ✅ Server file exists: server/mcp/gemini-server.js`)
} catch (error) {
  console.error(`   ❌ Error checking server file: ${error.message}`)
  process.exit(1)
}

// Check 3: Verify dependencies
console.log('\n3. Checking dependencies...')
try {
  const packageJsonPath = join(workspaceRoot, 'package.json')
  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))
  
  const requiredDeps = ['@google/generative-ai', '@modelcontextprotocol/sdk']
  const missingDeps = []
  
  for (const dep of requiredDeps) {
    const allDeps = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies
    }
    if (!allDeps[dep]) {
      missingDeps.push(dep)
    }
  }
  
  if (missingDeps.length > 0) {
    console.error(`   ❌ Missing dependencies: ${missingDeps.join(', ')}`)
    console.error(`   Run: npm install ${missingDeps.join(' ')}`)
    process.exit(1)
  }
  
  console.log('   ✅ All required dependencies installed')
} catch (error) {
  console.error(`   ❌ Error checking dependencies: ${error.message}`)
  process.exit(1)
}

// Check 4: Verify environment variable
console.log('\n4. Checking environment variables...')
const geminiKey = process.env.GEMINI_API_KEY || process.env.VITE_GOOGLE_API_KEY
if (!geminiKey) {
  console.warn('   ⚠️  GEMINI_API_KEY not set in environment')
  console.warn('   ⚠️  Make sure to set it before using the MCP server')
} else {
  console.log('   ✅ GEMINI_API_KEY is set')
}

// Check 5: Verify Node.js version
console.log('\n5. Checking Node.js version...')
const nodeVersion = process.version
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0])
if (majorVersion < 18) {
  console.warn(`   ⚠️  Node.js ${nodeVersion} detected. Recommended: Node.js 18+`)
} else {
  console.log(`   ✅ Node.js ${nodeVersion}`)
}

console.log('\n✨ MCP Server Integration Verification Complete!')
console.log('\n📋 Next Steps:')
console.log('   1. Ensure GEMINI_API_KEY is set in your environment')
console.log('   2. Restart Cursor IDE to load the MCP server configuration')
console.log('   3. Check Cursor Settings > MCP Servers to verify connection')
console.log('   4. Use MCP tools via Cursor\'s AI assistant\n')

