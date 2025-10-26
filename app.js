console.log("Welcome to GenAi !!!");


import { configDotenv } from "dotenv";

configDotenv()

import readline from 'node:readline/promises'
import Groq from "groq-sdk";
import { tavily } from "@tavily/core";


const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });


const tools = [
    {
        type: 'function',
        function: {
            name: 'webSearch',
            description: "search the latest information and realtime data on internet",
            parameters: {
                type: 'object',
                properties: {

                    query: {
                        type: "string",
                        description: "search query to perform serach on internet"
                    }

                },
                required: ["query"]
            }
        }
    }
]


const messages = [
    {
        role: "system",
        content: `You r a Alpha , Personal assiant who answer the asked questions.
        you have access to the following tools:
        1. webSearch({query}: {query: string})//search the latest information and realtime data on internet
        Today date and time ${new Date().toUTCString()} `
    }
   
]

async function main() {

    const rl = readline.createInterface({input:process.stdin, output:process.stdout })

    while(true){

     const question = await rl.question("You: ")

       messages.push({
        role:"user",
        content:question
       })

       if( question ==="bye"){
        break;
       }

        while (true) {
        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            temperature: 0,
            messages: messages,
            tools: tools
        })

        //assistant msg --> push to messages to maintain chat history
        messages.push(response.choices[0].message)

        const toolCalls = response.choices[0].message.tool_calls

        if (!toolCalls) {
            console.log(`Assistant: ${response.choices[0].message.content}`);
            break;
        }

        for (const tool of toolCalls) {

            const functionName = tool.function.name
            const functionParam = tool.function.arguments

            if (functionName === "webSearch") {
                const tool_result = await webSearch(JSON.parse(functionParam))


                // tool msg ---> push to messages to maintian chat history
                messages.push({
                    tool_call_id: tool.id,
                    role:"tool",
                    name:functionName,
                    content: tool_result
                })

            }

        }
    }

    }



}




main()


async function webSearch({ query }) {

    console.log("Calling web search !!!");

    const response = await tvly.search("when was iphone 16 launched ?");

    const finalResult = response.results.map((result) => result.content).join("\n\n")



    return finalResult
}
