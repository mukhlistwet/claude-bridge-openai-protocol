🚀 1️⃣ Auto-Start PowerShell Script (One Command Setup)

Create a file:

start-claude.ps1


Paste this:

Write-Host "🚀 Starting Claude Bridge + CLI Proxy Setup..." -ForegroundColor Cyan

# ===== CONFIG =====
$OPENAI_BASE_URL="http://localhost:8317"
$OPENAI_API_KEY="12345"
$ANTHROPIC_BASE_URL="http://localhost:9333"
$ANTHROPIC_AUTH_TOKEN="sk-dummy"

# Default model (change if needed)
$MODEL="gpt-5.3-codex"

# ===== SET ENV =====
$env:OPENAI_BASE_URL=$OPENAI_BASE_URL
$env:OPENAI_API_KEY=$OPENAI_API_KEY

$env:ANTHROPIC_BASE_URL=$ANTHROPIC_BASE_URL
$env:ANTHROPIC_AUTH_TOKEN=$ANTHROPIC_AUTH_TOKEN
$env:ANTHROPIC_MODEL=$MODEL
$env:ANTHROPIC_SMALL_FAST_MODEL=$MODEL

Write-Host "🔌 Launching Bridge Server..." -ForegroundColor Yellow

Start-Process -NoNewWindow node -ArgumentList "server.mjs"

Start-Sleep -Seconds 2

Write-Host "✅ Bridge running at $ANTHROPIC_BASE_URL" -ForegroundColor Green
Write-Host "🧠 Model: $MODEL" -ForegroundColor Green
Write-Host ""
Write-Host "Opening Claude CLI..." -ForegroundColor Cyan

claude

▶ Run It
powershell -ExecutionPolicy Bypass -File .\start-claude.ps1


Done. One command. Everything auto-configures.

🧠 2️⃣ Smart Model Switch Preset (Coding vs Reasoning)

Create:

model-switch.ps1


Paste this:

param(
    [string]$mode="coding"
)

$env:ANTHROPIC_BASE_URL="http://localhost:9333"
$env:ANTHROPIC_AUTH_TOKEN="sk-dummy"

switch ($mode) {
    "coding" {
        $env:ANTHROPIC_MODEL="gpt-5.3-codex"
        $env:ANTHROPIC_SMALL_FAST_MODEL="gpt-5.1-codex-mini"
        Write-Host "🧑‍💻 Coding mode activated (GPT-5.3-Codex)" -ForegroundColor Green
    }
    "reasoning" {
        $env:ANTHROPIC_MODEL="deepseek-v3.2-reasoner"
        $env:ANTHROPIC_SMALL_FAST_MODEL="deepseek-v3.2"
        Write-Host "🧠 Reasoning mode activated (DeepSeek Reasoner)" -ForegroundColor Green
    }
    "fast" {
        $env:ANTHROPIC_MODEL="gpt-5.1-codex-mini"
        $env:ANTHROPIC_SMALL_FAST_MODEL="gpt-5.1-codex-mini"
        Write-Host "⚡ Fast / Token Saver mode activated" -ForegroundColor Green
    }
    default {
        Write-Host "Unknown mode. Use: coding | reasoning | fast" -ForegroundColor Red
        return
    }
}

claude

▶ Usage

Coding mode:

.\model-switch.ps1 coding


Reasoning mode:

.\model-switch.ps1 reasoning


Token saver mode:

.\model-switch.ps1 fast

⚡ 3️⃣ Token-Efficient Configuration Template

Create .env:

# Proxy
OPENAI_BASE_URL=http://localhost:8317
OPENAI_API_KEY=12345

# Bridge
ANTHROPIC_BASE_URL=http://localhost:9333
ANTHROPIC_AUTH_TOKEN=sk-dummy

# Default Models
ANTHROPIC_MODEL=gpt-5.1-codex-mini
ANTHROPIC_SMALL_FAST_MODEL=gpt-5.1-codex-mini

💡 Best Practice Strategy
Task Type	Model	Why
Large refactor	gpt-5.3-codex	Deep code reasoning
Architecture planning	deepseek-v3.2-reasoner	Long chain reasoning
Quick edits	gpt-5.1-codex-mini	Cheap + fast
Massive multi-file	gpt-5.3-codex	Strongest codex
