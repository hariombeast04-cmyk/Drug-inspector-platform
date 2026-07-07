#!/bin/bash

# Drug Inspector 26 - Setup Script for Linux/Mac
# This script automates the setup process

set -e  # Exit on error

echo "🚀 Drug Inspector 26 - Setup Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js found: $NODE_VERSION"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm found: $NPM_VERSION"
echo ""

# Step 1: Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""

# Step 2: Check for .env.local
if [ ! -f .env.local ]; then
    echo "⚙️  Creating .env.local from template..."
    cp .env.example .env.local
    echo "📝 Please edit .env.local with your Supabase credentials:"
    echo "   NEXT_PUBLIC_SUPABASE_URL=your_url"
    echo "   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key"
    echo ""
    echo "Get credentials from: https://supabase.com/dashboard/projects"
    echo ""
    read -p "Press Enter after updating .env.local..."
fi

# Step 3: Check if .env.local has values
if grep -q "your_" .env.local; then
    echo "⚠️  WARNING: .env.local still contains placeholder values!"
    echo "Please update the following in .env.local:"
    grep "your_" .env.local
    echo ""
    read -p "Update .env.local and press Enter to continue..."
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the development server, run:"
echo "   npm run dev"
echo ""
echo "📖 Then open http://localhost:3000 in your browser"
echo ""
echo "📚 For more information, see README.md"
