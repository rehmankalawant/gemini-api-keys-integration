# Gemini AI Integration with Next.js

![Project Preview](/public/project-preview.png)

A simple Next.js project integrated with the Google Gemini API to generate AI-powered responses.

## Prerequisites

- Node.js installed
- Google Gemini API Key

## Getting a Gemini API Key

1. Visit Google AI Studio: https://aistudio.google.com/
2. Sign in with your Google account.
3. Click **Get API Key**.
4. Create a new API key and copy it.

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/rehmankalawant/gemini-api-keys-integration.git

   cd <project-folder>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Gemini Integration

The project uses the Gemini API through the API key stored in `.env`. API requests are handled securely on the server side and used to generate AI responses within the application.

## Features

- Next.js App Router
- Gemini AI Integration
- Environment Variable Configuration
- Responsive UI

## Tech Stack

- Next.js
- React
- Google Gemini API
- TypeScript (if applicable)

## Note

Never commit your `.env` file or API key to version control.
