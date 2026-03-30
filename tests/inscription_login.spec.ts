import { test, expect } from '@playwright/test'

// variables partagées
let email: string
let password: string

test.describe("Inscription + Login", () => {

  test.beforeAll(() => {
    let number = Math.floor(Math.random() * 200) + 10
    email = `kenza${number}@gmail.com`
    password = `pass${number}012@`
  })

  test("inscription", async ({ page }) => {
    await page.goto("https://agropeyi.fr/")

    await page.getByRole("link", { name: "Inscription" }).click()
    await expect(page).toHaveURL("https://agropeyi.fr/inscription.php")

    await page.locator("#nom").fill("tafat")
    await page.locator("#prenom").fill("kenza")
    await page.locator("#email").fill(email)
    await page.locator("#telephone").fill("+33765521819")
    await page.locator("#adresse").fill("2 rue place des republic")
    await page.locator("#code_postal").fill("75825")
    await page.locator("#ville").fill("paris")
    await page.selectOption("#pays", "Guadeloupe")
    await page.locator("#mot_de_passe").fill(password)
    await page.locator("#confirmer_mot_de_passe").fill(password)

    await page.getByRole("button", { name: "S'inscrire" }).click()
    await expect(page.locator(".alert.alert-success")).toBeVisible()
  })

  test("login", async ({ page }) => {
    await page.goto("https://agropeyi.fr/")

    await page.getByRole("link", { name: "Connexion" }).click()
    await page.locator("#email").fill(email)
    await page.locator("#mot_de_passe").fill(password)
    await page.getByRole("button", { name: "Se connecter" }).click()
  })
})