# LaunchForge AI

LaunchForge AI is a multi-agent product studio that turns a rough product idea into a focused launch blueprint. Enter an idea and a specialized AI strategist returns positioning, target customers, product benefits, launch messaging, go-to-market steps, and risks to consider.

## What It Does

- Accepts product ideas for SaaS, mobile apps, services, marketplaces, and more
- Generates product positioning and target audience segments
- Creates a launch headline and clear product benefits
- Suggests practical launch channels and campaign steps
- Highlights risks and assumptions before launch
- Uses a compact Groq-powered workflow to keep generation fast and quota-conscious

## Tech Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- LangChain and LangGraph
- Groq API with `openai/gpt-oss-20b`
- Lucide React icons

## Run Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Groq API key

Create a `.env.local` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Create a key from the [Groq Console](https://console.groq.com/keys). Never commit `.env.local` or share your API key publicly.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev      # Start the local development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run start    # Start the production server
```

## How It Works

1. The user submits a product idea from the LaunchForge workspace.
2. The `/api/launch` route validates the request and invokes the LangGraph workflow.
3. The strategist agent uses Groq to create a structured JSON launch result.
4. The result is rendered as positioning, audience, benefits, messaging, strategy, and risks.

The current workflow intentionally uses one compact model request per launch. This keeps the experience responsive and reduces the chance of hitting Groq token-per-minute limits during development.

## Deploying

LaunchForge can be deployed to Vercel or any platform that supports Next.js:

1. Import this repository: [github.com/hemant-312011/launchforge](https://github.com/hemant-312011/launchforge)
2. Set the `GROQ_API_KEY` environment variable in the hosting provider.
3. Use `npm run build` as the build command.
4. Deploy and open the generated URL.

Keep the API key server-side. The application reads it from the API route and does not expose it to the browser.

## Example Ideas

Try prompts such as:

- An AI code review platform for software teams
- A meal-planning app for people with dietary restrictions
- A collaboration workspace for remote engineering teams
- A language tutor that gives real-time pronunciation feedback

## Notes

Groq applies rate limits based on model and account tier. If a request returns a `429` response, wait for the reset window before trying again. The app displays a clear message for this case.

## License

This project is for learning and experimentation.
