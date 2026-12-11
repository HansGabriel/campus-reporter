import type { Category, Draft } from './report'

/**
 * A stand-in for a real AI model, so the demo works with no internet and no API key.
 * To use a real model, call it here and keep the same return shape.
 */
export async function draftReport(message: string, { delayMs = 0 } = {}): Promise<Draft> {
  if (delayMs) await new Promise((done) => setTimeout(done, delayMs)) // real models take a moment

  const text = message.toLowerCase()
  return {
    category: guessCategory(text),
    location: findPlace(text),
    summary: tidy(message),
  }
}

function guessCategory(text: string): Category {
  // Safety goes first: "smoke coming from the light" is not a broken light.
  if (/\b(fire|smoke|sparks?|(exposed|live|loose) wires?|injur\w*|unsafe)\b/.test(text)) return 'Safety'
  if (/wi-?fi|wireless|internet|computer|projector|printer/.test(text)) return 'IT / Network'
  if (/leak|light|chair|door|aircon|toilet/.test(text)) return 'Facilities'
  return 'Other'
}

/** Only a specific place counts. "Near the library" is not specific enough. */
function findPlace(text: string): string {
  const place = text.match(/\b(lab|room) ?\d+\b|\b(in|at) the (library|canteen|gym)\b/)
  if (!place) return ''
  return capitalize(place[0].replace(/^(in|at) the /, ''))
}

function tidy(message: string): string {
  return capitalize(message.trim()).replace(/[.!]*$/, '.')
}

const capitalize = (text: string) => text.replace(/^\w/, (c) => c.toUpperCase())

/** When the AI is unavailable: never lose the student's words, and guess nothing else. */
export function offlineDraft(message: string): Draft {
  return { category: '', location: '', summary: tidy(message) }
}
