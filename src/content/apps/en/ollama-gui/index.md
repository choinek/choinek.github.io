---
name: ollama-gui
url: https://ollama-gui.chojnicki.link/
label: Local AI
description: "Browse, pull, run, create, copy and remove local Ollama models from your browser."
cover: ./cover.webp
coverAlt: "The start screen of ollama-gui with no Ollama server connected: a side menu (Models, Pull, Running, Chat, Create, Embed), a “Not connected” status and a notice with the commands that allow the page to reach Ollama."
order: 4
---

## What it does

ollama-gui is a browser interface for the models on your own Ollama server. You can browse, pull, run, create, copy and remove local models from it. The side menu has Models, Pull, Running, Chat, Create and Embed.

## How to use it

1. Start Ollama on your machine with `ollama serve`. The page connects to `http://localhost:11434` by default.
2. Allow requests from the app's address in Ollama, using the `OLLAMA_ORIGINS` setting. The start screen shows the command for macOS, Linux and Windows. Then restart Ollama.
3. Choose "Retry connection". Your models appear under Models.
4. No server at hand? "Explore with demo data", or the Demo switch at the top right, shows the app with sample data.

## Good to know

- The app says that your browser talks to Ollama directly and that nothing is proxied through a server.
- Without a reachable Ollama server it shows "Not connected" and the setup instructions, which is what the screenshot above shows.
