/**
 * Which Claude model Etta talks to, called directly on the Anthropic API.
 * Override with ETTA_MODEL using an Anthropic model ID (e.g. "claude-opus-5-5").
 */
export const ETTA_DEFAULT_MODEL = 'claude-haiku-4-5'

export const getEttaModelId = (): string => process.env.ETTA_MODEL || ETTA_DEFAULT_MODEL
