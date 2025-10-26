GenAi
Minimal local CLI assistant using Groq and Tavily.

🧠 Overview
GenAi is a lightweight Node.js command-line chatbot that uses cutting-edge AI technologies to provide intelligent, real-time answers.
It combines Groq’s Llama-3.3-70B model for reasoning with Tavily’s real-time web search API, offering contextual and up-to-date conversational capabilities — all locally via the command line.

Key Features
Conversational CLI chatbot using Groq SDK

Real-time search tool powered by Tavily

Chat memory maintained in session (no external DB)

Modular tool-calling system with JSON schema integration

Fully implemented in pure Node.js (ESM) — zero frameworks

⚙️ Prerequisites
Node.js v18+

npm

Valid Groq and Tavily API keys

📦 Installation
Clone the repository

bash
git clone https://github.com/yourusername/genai.git
cd genai
Install dependencies

bash
npm install
Set up environment variables

Create a .env file in your project root:

bash
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
🚀 Usage
Run the Assistant
Start the chatbot:

bash
node index.js
Example session:

bash
Welcome to GenAi !!!
You: What’s the capital of Japan?
Assistant: The capital of Japan is Tokyo.

You: What is the latest iPhone model?
Calling web search !!!
Assistant: The iPhone 16 series was launched in September 2024, featuring the A18 Pro chip and enhanced camera performance.

You: bye
(Exiting the assistant)
CLI Commands
Command	Description
node index.js	Start the interactive AI assistant
bye	Ends the conversation and exits the CLI
Ctrl + C	Force terminate the session
🧾 Example Usage
Example 1 — General Questions
text
You: Who is the CEO of OpenAI?
Assistant: As of 2025, the CEO of OpenAI is Sam Altman.
Example 2 — Real-Time Web Search (Tavily Tool Call)
text
You: Latest news about SpaceX Starship?
Calling web search !!!
Assistant: SpaceX successfully launched Starship Flight 6 in October 2025, achieving full reusability milestones.
🧩 Project Structure
text
genai/
│
├── app.js          # Main chatbot logic and runtime
├── package.json      # Project metadata and npm settings
├── .env              # Environment configuration (API keys)
└── README.md         # Documentation file
🔍 Core Implementation Concepts
1. Tool Definitions
Each function (tool) the assistant can call is declared in a standard JSON schema format:

js
const tools = [
  {
    type: "function",
    function: {
      name: "webSearch",
      description: "Search the latest information on the internet",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Search query to perform on the internet"
          }
        },
        required: ["query"]
      }
    }
  }
];
2. System Prompt
js
const messages = [
  {
    role: "system",
    content: `You are Alpha, a personal assistant who answers user questions.
You can use the following tool:
1. webSearch({query: string}) to find real-time online data.
Today is ${new Date().toUTCString()}.`
  }
];
3. Conversational Flow
User asks a question.

Groq LLM decides if a web search is needed.

If needed, Tavily API is called.

The assistant merges results and responds intelligently.