import { anthropic } from '@ai-sdk/anthropic'

/** Web search for Etta, using Anthropic's native web search tool. */
export function getResearchTools() {
  return {
    web_search: anthropic.tools.webSearch_20250305({
      maxUses: 3,
    }),
  }
}
