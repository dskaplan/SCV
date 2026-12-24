import { openai } from '@ai-sdk/openai'

/** Web search for Etta, using OpenAI's native web search tool. */
export function getResearchTools() {
  return {
    web_search: openai.tools.webSearch(),
  }
}
