🚀 How to Start
1️⃣ Start the Bridge Server

Open a terminal and run:

$env:OPENAI_BASE_URL="http://localhost:8317"
$env:OPENAI_API_KEY="12345"
node server.mjs


If everything works, stop it with:

Ctrl + C


Then run it in background (optional):

Start-Process -NoNewWindow node -ArgumentList "server.mjs"


Verify the bridge is running:

curl http://localhost:9333


You should receive a valid response.

2️⃣ Configure Claude CLI Environment

In a new terminal, set the Anthropic-compatible bridge variables:

$env:ANTHROPIC_BASE_URL="http://localhost:9333"
$env:ANTHROPIC_AUTH_TOKEN="sk-dummy"
$env:ANTHROPIC_MODEL="deepseek-v3.2"
$env:ANTHROPIC_SMALL_FAST_MODEL="deepseek-v3.2"

3️⃣ Choose Your Model

You can change the model anytime:

$env:ANTHROPIC_MODEL="deepseek-v3.2"
$env:ANTHROPIC_SMALL_FAST_MODEL="deepseek-v3.2"


Replace deepseek-v3.2 with any model available in your CLI Proxy config
(e.g., gpt-5.3-codex, gpt-5.1-codex-mini, etc.)

Example:

$env:ANTHROPIC_MODEL="gpt-5.3-codex"
$env:ANTHROPIC_SMALL_FAST_MODEL="gpt-5.3-codex"

4️⃣ Launch Claude CLI
claude


If prompted, select the model you configured.

✅ Done — Happy coding!

🔎 Troubleshooting

Make sure CLI Proxy is running on http://localhost:8317

Make sure bridge is running on http://localhost:9333

Always start Claude CLI in a new terminal

Set environment variables before running claude
