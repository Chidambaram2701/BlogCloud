# CloudBlog Platform

**CloudBlog Platform** is a modern, responsive web application built with React and powered by Google's Gemini AI. It combines clean aesthetics with advanced AI capabilities to enhance your blogging experience.

## Features

*   **AI-Powered Summarization**: Instantly summarize lengthy blog posts into professional, concise excerpts using Gemini's `gemini-3-flash-preview` model.
*   **Intelligent Topic Research**: Leverage Google Search grounding via Gemini to discover trending facts and authoritative sources for your next blog post.
*   **Visual Excellence**: A sleek, professional interface featuring a radiant background, smooth interactions, and custom typography (Manrope).
*   **Responsive Design**: Optimized for all devices, ensuring a seamless experience on desktop, tablet, and mobile.
*   **Cloud-Native Architecture**: Built with Vite for lightning-fast development and optimized production builds.

## Tech Stack

*   **Frontend Framework**: React 19 (TypeScript)
*   **Build Tool**: Vite
*   **Routing**: React Router DOM (v7)
*   **AI Integration**: Google Generative AI (`@google/genai`)
*   **Styling**: Tailwind CSS (via CDN) with custom utility classes and `Manrope` typography

## Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js**: v18.0.0 or higher
*   **npm**: v9.0.0 or higher

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Chidambaram2701/BlogCloud.git
cd cloudblog-platform/cloudblog-backend
npm install
node server.js
```

### 5. Configure Backend

Create a `.env` file in `cloudblog-backend` with:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=cloudblog_db
```

```bash
npm install
```

### 3. Configure Environment Variables

Create a file named `.env.local` in the root directory. Add your Google Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
```

> **Note**: This application uses `GEMINI_API_KEY` as defined in `vite.config.ts`. The API key is injected into the application build, so ensure it is not exposed in public repositories. Using `.env.local` keeps it safe locally.

### 4. Run the Development Server

Start the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000` (or another port if 3000 is busy).

## Project Structure

```text
cloudblog-platform/
├── components/          # Reusable UI components
├── pages/              # Application pages (BlogList, etc.)
├── services/           # API services (geminiService.ts)
├── App.tsx             # Main application component
├── index.css           # Global styles and themes
├── index.tsx           # Application entry point
├── .env.local          # Local environment variables (git-ignored)
├── index.html          # HTML entry point (Vite)
├── package.json        # Dependencies and scripts
└── vite.config.ts      # Vite configuration
```

## AI Capabilities

This platform utilizes the **Gemini 1.5 Flash** (preview) model for:

*   **Text Generation**: Creating summaries and content suggestions.
*   **Grounding**: Accessing real-time information via Google Search to provide up-to-date facts and verified sources.

## License

This project is open-source and available under the [MIT License](LICENSE).
