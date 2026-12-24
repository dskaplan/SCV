/**
 * Which OpenAI model Etta talks to, called directly on the OpenAI API.
 * Override with ETTA_MODEL using an OpenAI model ID (e.g. "gpt-6.1-terra").
 */
export const ETTA_DEFAULT_MODEL = 'gpt-6-luna'

export const getEttaModelId = (): string => process.env.ETTA_MODEL || ETTA_DEFAULT_MODEL
