# React + Vite Weather App# React + Vite



A simple weather application built with React and Vite that displays 7-day weather forecasts with temperature data in Fahrenheit.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## FeaturesCurrently, two official plugins are available:



- Real-time weather data from Open-Meteo API- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- City search with geocoding (Open-Meteo + Nominatim fallback)- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- 7-day forecast display

- Temperature conversion (Celsius to Fahrenheit)## React Compiler

- Interactive weather charts

- Responsive UI with dynamic weather-based backgroundsThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).



## Getting Started## Expanding the ESLint configuration



1. Install dependencies:If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



```bash## OpenAI Chatbot setup

npm install

```The project includes a small AI Chatbot that uses the OpenAI API. To enable it locally:



2. Start the development server:1. Create a `.env` file at the project root (next to `package.json`).

2. Add your OpenAI API key:

```bash

npm run dev```

```VITE_OPENAI_API_KEY=sk-REPLACE_WITH_YOUR_KEY

```

3. Build for production:

3. Restart the dev server so Vite picks up the environment variable:

```bash

npm run build```bash

```npm run dev

```

## Available Scripts

Note: Do NOT commit your `.env` file. A `.env.example` file is included in the repo to show the required variable name.

- `npm run dev` - Start development server

- `npm run build` - Build for production### Mock AI mode

- `npm run lint` - Run ESLint

- `npm run preview` - Preview production buildIf you don't provide an OpenAI API key, the Chatbot will run in a safe "mock" mode that returns canned replies. This is useful for local UI testing without exposing or using an API key. To get real AI responses, add `VITE_OPENAI_API_KEY` to `.env` and restart the dev server.



## React + Vite Setup### Optional server-side OpenAI proxy



This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.For safer local testing or production, you can run a small server-side proxy so the API key is only stored on the server. Steps:



Currently, two official plugins are available:1. In the `server` folder, create a `.env` (or set environment) with:



- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh```

- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast RefreshOPENAI_API_KEY=sk-REPLACE_WITH_YOUR_KEY

```

## React Compiler

2. Install server deps and start the proxy:

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

```powershell

## Expanding the ESLint configurationcd server

npm install

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.npm run start

```

3. Tell the client to use the proxy by adding to the client `.env`:

```
VITE_USE_PROXY=true
```

4. Restart the Vite dev server.

The client will then POST to `/api/openai/chat` on the same origin (Vite dev server proxies requests to the server if configured), or you can set up a separate reverse proxy in production.

## Quick PowerShell start (recommended - proxy)

If you prefer PowerShell, here are copy-pasteable commands to run the proxy (server) and the client. The proxy keeps your OpenAI key on the server.

1. In one PowerShell window, start the proxy with your OpenAI key:

```powershell
# from project root
cd server
$env:OPENAI_API_KEY='sk-REPLACE_WITH_YOUR_KEY'
npm install
npm start
```

2. In a second PowerShell window, enable the client to use the proxy and start Vite:

```powershell
# from project root
$env:VITE_USE_PROXY='true'
npm install
npm run dev
```

Notes:
- Replace `sk-REPLACE_WITH_YOUR_KEY` with your real key. Do NOT commit the key. Rotate keys when you suspect leakage.
- If you want to run the client directly without the proxy (not recommended for production), set `VITE_OPENAI_API_KEY` in the client `.env` instead.
