const mockWebSearch = jest.fn(() => ({ type: 'web_search' }))

jest.mock('@ai-sdk/openai', () => ({
  openai: { tools: { webSearch: () => mockWebSearch() } },
}))

import { getResearchTools } from '~/lib/etta/tools/research'

describe('getResearchTools', () => {
  it("should give Etta OpenAI's native web search", () => {
    expect(getResearchTools().web_search).toEqual({ type: 'web_search' })
  })
})
