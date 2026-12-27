import { expect, test, type Page } from "@playwright/test";

const rows = (page: Page) => page.locator("#table tbody tr");
const firstCell = (page: Page) => rows(page).first().locator("td").first();
const pageButton = (page: Page, name: string) =>
    page.getByRole("navigation", { name: "Pagination" }).getByRole("button", { name, exact: true });
const search = async (page: Page, phrase: string) => page.getByPlaceholder("Search..").pressSequentially(phrase);

for (const method of ["GET", "POST"]) {
    test.describe(`using ${ method } requests`, () => {
        test.beforeEach(async ({ page }) => {
            await page.goto(`/?method=${ method }`);
            await expect(rows(page)).toHaveCount(10);
        });

        test("sorts data", async ({ page }) => {
            const header = page.getByRole("columnheader", { name: "ID" });

            // Ascending order does not change the first row, so wait for the second finished request instead
            await header.click();
            await expect(page.locator("#log [data-event=after-data-fetch]")).toHaveCount(2);
            await expect(firstCell(page)).toHaveText("1");

            await header.click();
            await expect(firstCell(page)).toHaveText("95");
        });

        test("sorts data with the keyboard", async ({ page }) => {
            const header = page.getByRole("columnheader", { name: "ID" });

            // The header has to stay focused after the data is refreshed
            await header.focus();
            await page.keyboard.press("Enter");
            await expect(header).toHaveAttribute("aria-sort", "ascending");
            await expect(page.locator("#log [data-event=after-data-fetch]")).toHaveCount(2);

            await page.keyboard.press("Space");
            await expect(header).toHaveAttribute("aria-sort", "descending");
            await expect(firstCell(page)).toHaveText("95");
            await expect(header).toBeFocused();
        });

        test("navigates between pages", async ({ page }) => {
            await pageButton(page, "Next page").click();
            await expect(firstCell(page)).toHaveText("11");

            await pageButton(page, "10").click();
            await expect(firstCell(page)).toHaveText("91");
            await expect(rows(page)).toHaveCount(5);
            await expect(pageButton(page, "Next page")).toBeDisabled();
        });

        test("changes the page size", async ({ page }) => {
            await page.locator(`select[name="ft-size-selector"]`).selectOption("50");

            await expect(rows(page)).toHaveCount(50);
            await expect(page.getByText("1 - 50 of 95 entries (Page 1 of 2)")).toBeVisible();
        });

        test("searches and shows the placeholder when nothing matches", async ({ page }) => {
            await search(page, "young");
            await expect(page.getByText("1 - 10 of 10 entries")).toBeVisible();

            await search(page, "xyz");
            await expect(page.getByText("No data available")).toBeVisible();
        });

        test("filters data", async ({ page }) => {
            await page.locator(`select[name="ft-filter-type"]`).selectOption("Administrator");
            await expect(page.getByText("of 10 entries")).toBeVisible();

            await page.getByRole("button", { name: "Marketing" }).click();
            await expect(page.getByText("No data available")).toBeVisible();
        });

        test("navigates between pages of search results", async ({ page }) => {
            await search(page, "marketing");
            await expect(page.getByText("1 - 10 of 47 entries")).toBeVisible();

            await pageButton(page, "Next page").click();
            await expect(page.getByText("11 - 20 of 47 entries")).toBeVisible({ timeout: 2000 });
        });
    });
}

test("recovers after a server error", async ({ page }) => {
    await page.goto("/");
    await expect(rows(page)).toHaveCount(10);

    await page.getByLabel("Response").selectOption("500");
    const failedResponse = page.waitForResponse(response => response.status() === 500);
    await pageButton(page, "Next page").click();
    await failedResponse;

    await page.getByLabel("Response").selectOption("200");
    await pageButton(page, "Next page").click();
    await expect(firstCell(page)).toHaveText("11", { timeout: 2000 });
});
