import { toNestErrors } from '@hookform/resolvers'
import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form'
import type { z } from 'zod'

/**
 * react-hook-form resolver that reports the first issue per top-level field.
 * Forms with nested fields need zodResolver from @hookform/resolvers instead.
 */
export const zodFormResolver =
  <TValues extends FieldValues>(schema: z.ZodType<TValues, TValues>): Resolver<TValues> =>
  (values, _context, options) => {
    const result = schema.safeParse(values)
    if (result.success) return { values: result.data, errors: {} }

    const errors: Record<string, { type: string; message: string }> = {}
    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? 'root')
      errors[field] ??= { type: issue.code, message: issue.message }
    }
    return { values: {}, errors: toNestErrors(errors as FieldErrors<TValues>, options) }
  }
