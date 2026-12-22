import { existsSync } from 'node:fs'
import { expect, test } from 'vitest'
import { stories } from '../shared/stories'

test('the journal includes the lead article and sorts by newest date', () => {
  expect(stories.some(story => story.slug === 'long-way')).toBe(true)
  const dates = stories.map(story => story.date)
  expect(dates).toEqual([...dates].sort().reverse())
})

test('journal links and images match each story', () => {
  for (const story of stories) {
    expect(story.href).toBe(`/journal/${story.slug}/`)
    expect(existsSync(`public/images/${story.image}.webp`), story.image).toBe(true)
  }
})
