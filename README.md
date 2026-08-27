# LaunchForge AI

> Turn one product idea into a complete launch strategy using a team of specialized AI agents.

LaunchForge AI is a production-style multi-agent AI product studio built with Next.js, LangGraph, LangChain, and Groq.

Instead of asking one AI model to handle everything, LaunchForge breaks the product-launch problem into specialized stages. Each agent focuses on a specific responsibility and passes its output to the next stage of the workflow.

The result is a structured launch blueprint covering product positioning, target audience, launch messaging, benefits, go-to-market strategy, and potential risks.

---

## ✨ What LaunchForge Does

Give LaunchForge a raw product idea such as:

> "An AI-powered fitness coach for busy professionals"

The multi-agent workflow transforms that idea into a structured launch strategy.

### Generated Output

- Product positioning
- Target audience
- Product benefits
- Launch messaging
- Go-to-market strategy
- Launch channels
- Key risks and assumptions
- Strategic recommendations

---

## 🤖 Multi-Agent Architecture

LaunchForge uses a specialized agent workflow instead of relying on a single general-purpose response.

### 1. Research Agent

Analyzes the product idea and identifies:

- Market opportunities
- Customer problems
- Relevant trends
- Competitive considerations
- Important research insights

### 2. Product Strategist Agent

Uses the research to define:

- Product positioning
- Core value proposition
- Target customers
- Product benefits
- Differentiation

### 3. Marketing Agent

Transforms the strategy into launch messaging and marketing direction:

- Launch headline
- Marketing message
- Customer-facing benefits
- Launch channels
- Campaign ideas

### 4. Final Strategist Agent

Combines the previous agent outputs and produces the final launch blueprint.

It also identifies:

- Strategic risks
- Assumptions
- Recommended launch steps
- Final positioning

---

## 🔄 Agent Workflow

```text
                    Product Idea
                         │
                         ▼
                ┌─────────────────┐
                │ Research Agent  │
                └────────┬────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │ Product Strategist  │
              └──────────┬──────────┘
                         │
                         ▼
               ┌──────────────────┐
               │ Marketing Agent  │
               └────────┬─────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │ Final Strategist     │
             └──────────┬───────────┘
                        │
                        ▼
                 Launch Blueprint