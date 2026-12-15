/**
 * Config schema and resolution for `dsh-sr-ledger`.
 * @module dsh-sr-ledger/config
 */

import path from 'node:path'
import z from '@deepseek-ai/schemastery'

/** Raw plugin config. */
export interface Config {
  enabled?: boolean
  /** Ledger root (one directory per review, or the review root itself). */
  root?: string
  /** Maximum characters accepted by one `sr_import` call (default 2,000,000). */
  maxImportChars?: number
}

/** Fully resolved config. */
export interface ResolvedConfig {
  readonly enabled: boolean
  readonly root: string
  readonly maxImportChars: number
}

/** Schemastery schema. */
export const Config: z<Config> = z.object({
  enabled: z.boolean().default(true),
  root: z.string().default('.sr-ledger'),
  maxImportChars: z.number().default(2_000_000),
})

/**
 * Validate raw values and fill explicit defaults.
 * @param config - raw plugin config.
 * @returns the fully resolved config.
 */
export function resolveConfig(config: Config = {}): ResolvedConfig {
  const root = config.root ?? '.sr-ledger'
  if (typeof root !== 'string' || root.trim() === '') throw new TypeError('root must be a non-empty path')
  const maxImportChars = config.maxImportChars ?? 2_000_000
  if (!Number.isSafeInteger(maxImportChars) || maxImportChars <= 0) {
    throw new TypeError(`maxImportChars must be a positive safe integer, got ${String(maxImportChars)}`)
  }
  return { enabled: config.enabled ?? true, root: path.resolve(root), maxImportChars }
}
