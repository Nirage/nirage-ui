import { expect, test } from "@playwright/test"

test("shows links to all English apps", async ({ page }) => {
  await page.goto("./")

  await expect(page).toHaveTitle(/English \| Wordle, Sentence & Vocabulary/)
  await expect(page.getByRole("link", { name: /Wordle/ })).toHaveAttribute("href", "https://wordle.nirage.co.uk")
  await expect(page.getByRole("link", { name: /Sentence/ })).toHaveAttribute("href", "https://sentence.nirage.co.uk")
  await expect(page.getByRole("link", { name: /Vocabulary/ })).toHaveAttribute(
    "href",
    "https://vocabulary.nirage.co.uk"
  )
})
