# Signal X | Offline SOS Mesh Network

Signal X is an emergency communications platform built with Next.js and Genkit, designed to route SOS messages through Bluetooth & Wi-Fi Direct Mesh Networking when the internet is unavailable.

## 💻 How to Open the Terminal

To run the commands below, you'll need to open the terminal in this editor:
1. **Menu**: Go to **Terminal** > **New Terminal** in the top menu bar.
2. **Keyboard Shortcut**: Press `Ctrl` + ` ` ` (backtick) on your keyboard.

## 🚀 Pushing to GitHub (The Easy Way)

We've provided a script to automate the setup and push process.

1. **Create a new repository** on [GitHub](https://github.com/new) (keep it empty).
2. **Copy the URL** of your new repository.
3. **Run the automation command** in the terminal:
   ```bash
   npm run git-push
   ```
4. **Paste your URL** when prompted.

## 🛠 Manual Push Instructions

If you prefer the manual way:

```bash
git init
git add .
git commit -m "Initial commit: Signal X"
git branch -M main
git remote add origin <YOUR_GITHUB_URL>
git push -u origin main
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI**: Genkit with Google Gemini
- **Styling**: Tailwind CSS & ShadCN UI
- **Icons**: Lucide React

## Development

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.
