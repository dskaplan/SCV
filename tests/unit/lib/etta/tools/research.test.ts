const mockWebSearch = jest.fn((options: unknown) => ({ type: 'web_search', options }))

jest.mock('@ai-sdk/anthropic', () => ({
  anthropic: { tools: { webSearch_20250305: (options: unknown) => mockWebSearch(options) } },
}))

import { getResearchTools } from '~/lib/etta/tools/research'

describe('getResearchTools', () => {
  it("should give Etta Anthropic's native web search", () => {
    const tools = getResearchTools()

    expect(tools.web_search).toEqual({ type: 'web_search', options: { maxUses: 3 } })
  })
})
