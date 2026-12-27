import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "jsdom",
        include: [ "test/{unit,functional}/**/*.test.ts" ],
        setupFiles: [ "test/support/setup.ts" ],
    },
});
