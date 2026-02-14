# Signal X | Offline SOS Mesh Network

Signal X is an emergency communications platform built with Next.js and Genkit, designed to route SOS messages through Bluetooth & Wi-Fi Direct Mesh Networking when the internet is unavailable.

## Features

- **Mesh Discovery**: Simulates peer-to-peer node discovery.
- **AI-Powered Network Intelligence**: Provides real-time status summaries using Genkit.
- **Intelligent Route Optimization**: Uses LLMs to find the most robust multi-hop path to an internet gateway.
- **Disaster Mode**: Automated high-alert protocols for emergency scenarios.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Pushing to GitHub

To push this project to your own GitHub repository, follow these steps:

1. **Create a new repository** on [GitHub](https://github.com/new).
2. **Initialize git** in your local project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Signal X SOS Mesh Network"
   ```
3. **Link your local repo** to GitHub (replace URL with your repo URL):
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI**: Genkit with Google Gemini
- **Styling**: Tailwind CSS & ShadCN UI
- **Icons**: Lucide React
