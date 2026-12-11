export const CATEGORIES = ['IT / Network', 'Facilities', 'Safety', 'Other'] as const

export type Category = (typeof CATEGORIES)[number]

/** What the AI suggests, or what the student is editing. Category may be blank until picked. */
export type Draft = {
  category: string
  location: string
  summary: string
}

/** A report the student approved and saved. */
export type Report = Draft & {
  id: string
  createdAt: string
}
