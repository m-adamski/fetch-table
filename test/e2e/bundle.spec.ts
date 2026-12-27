import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";
import { createConfig } from "../support/config";
import { handleRequest } from "../support/mock-api";

/**
 * Verifies the files distributed to users. Run "pnpm build" first to check the current code.
 */
test.beforeEach(async ({ page }) => {
    await page.route("http://localhost/", route => route.fulfill({
        contentType: "text/html",
        body: `<div id="table"></div>`,
    }));
    await page.route("http://localhost/api/**", async route => {
        const response = await handleRequest(new Request(route.request().url()));

        await route.fulfill({ contentType: "application/json", body: await response.text() });
    });
    await page.route("http://localhost/dist/*", route =>
        route.fulfill({ path: `.${ new URL(route.request().url()).pathname }` }));
    await page.goto("http://localhost/");
});

for (const file of ["table.bundle.js", "table.bundle.min.js"]) {
    test(`${ file } exposes the FetchTable global`, async ({ page }) => {
        await page.addScriptTag({ url: `/dist/${ file }` });
        await page.evaluate(config => new (window as any).FetchTable("#table", config).refreshData(), createConfig());

        await expect(page.locator("tbody tr")).toHaveCount(10);
    });
}

for (const file of ["table.bundle.esm.js", "table.bundle.esm.min.js"]) {
    test(`${ file } exports FetchTable as default`, async ({ page }) => {
        await page.evaluate(async ({ url, config }) => {
            const { default: FetchTable } = await import(url);

            new FetchTable("#table", config).refreshData();
        }, { url: `/dist/${ file }`, config: createConfig() });

        await expect(page.locator("tbody tr")).toHaveCount(10);
    });
}

test("the package can be loaded with require()", () => {
    const FetchTable = createRequire(import.meta.url)("@m-adamski/fetch-table");

    expect(FetchTable.name).toBe("FetchTable");
});
