# Year-in-Review Analyst – Basic Edition

A clean, static frontend prototype demonstrating the interface and layout of an annual review dashboard using hardcoded sample data.

## Prototype Scope

- **Static Sample Data Only**: Displays hardcoded 2026 sample figures for a fictional profile (Jordan Alvarez), including yearly overview KPIs, quarterly achievement highlights, productivity statistics, monthly activity and spend charts, expense categories, challenges, and recommendations.
- **Predefined Yearly Summary**: Shows a fixed narrative summary that remains identical regardless of user interaction.
- **Document Upload UI Preview**: Includes a drag-and-drop and file-selection preview queue (`PDF`, `TXT`, `CSV`, `XLSX`, `DOCX`) for demonstration purposes only. No document parsing, text extraction, backend processing, or AI analysis is performed.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying with GitHub and Vercel

No environment variables or backend services are required.

1. Push this repository to GitHub.
2. In Vercel, click **Add New Project** and import the GitHub repository.
3. Vercel automatically detects Vite via `vercel.json` (`npm run build` -> `dist`).
4. Click **Deploy**.
