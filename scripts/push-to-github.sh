#!/bin/bash

# Signal X GitHub Push Utility

echo "🚀 Preparing to push Signal X to GitHub..."

if [ ! -d ".git" ]; then
    echo "📦 Initializing local repository..."
    git init
    git branch -M main
fi

git add .
git commit -m "Update: Signal X Codebase"

if ! git remote | grep -q "origin"; then
    echo "🔗 No remote found. Please enter your GitHub Repository URL (e.g., https://github.com/user/repo.git):"
    read repo_url
    git remote add origin "$repo_url"
fi

echo "📤 Pushing to GitHub..."
git push -u origin main

echo "✅ Done! Your code is now live on GitHub."
