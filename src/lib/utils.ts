import { cn as mergeClassNames, type ClassValue } from "cn"

/**
 * Project-wide class-name merge (`cn`), configured for SafeBite's custom
 * design tokens.
 *
 * The default `cn` only knows stock Tailwind scale values, so our custom
 * radius tokens (`rounded-pill`, `rounded-input`, `rounded-card`,
 * `rounded-panel`) are treated as unrelated classes — className radius
 * overrides such as `className="rounded-input"` on Button would not win.
 *
 * This wrapper temporarily maps those tokens to arbitrary-value radius
 * classes that the default merger understands, then restores the SafeBite
 * token names. The result is standard tailwind-merge semantics (the last
 * radius class wins) without shipping the runtime compiler.
 *
 * Shared components import this from `@/lib/utils` (components.json alias).
 */
type RadiusToken = "pill" | "input" | "card" | "panel"

const customRadiusPattern =
  /(^|\s)((?:[^\s:]+:)*rounded(?:-(?:t|r|b|l|tl|tr|br|bl|s|e|ss|se|es|ee))?)-(pill|input|card|panel)(?=\s|$)/g

const placeholderPattern = /rounded(?:-(?:t|r|b|l|tl|tr|br|bl|s|e|ss|se|es|ee))?-\[var\(--sb-radius-(pill|input|card|panel)\)\]/g

const toMergerClass = (className: string) => {
  return className.replace(
    customRadiusPattern,
    (_match, leading: string, prefix: string, token: RadiusToken) =>
      `${leading}${prefix}-[var(--sb-radius-${token})]`,
  )
}

const restoreSafeBiteClassNames = (className: string) => {
  return className.replace(placeholderPattern, (match, token: string) =>
    match.replace(
      `[var(--sb-radius-${token})]`,
      token === "pill"
        ? "pill"
        : token === "input"
          ? "input"
          : token === "card"
            ? "card"
            : "panel",
    ),
  )
}

const normalizeClassValue = (value: ClassValue): ClassValue => {
  if (typeof value === "string") return toMergerClass(value)
  if (Array.isArray(value)) return value.map(normalizeClassValue)
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([className, enabled]) => [
        toMergerClass(className),
        enabled,
      ]),
    )
  }
  return value
}

export const cn = (...inputs: ClassValue[]) => {
  return restoreSafeBiteClassNames(
    mergeClassNames(...inputs.map(normalizeClassValue)),
  )
}
