import { defineConfig } from "vite";

const bundle = (format: "umd" | "es" | "cjs", fileName: string, minify: boolean = false) => ({
    format,
    entryFileNames: fileName,
    name: "FetchTable",
    minify,
});

export default defineConfig({
    publicDir: false,
    build: {
        target: "es2020",
        lib: { entry: "src/index.ts" },
        rolldownOptions: {
            output: [
                bundle("umd", "table.bundle.js"),
                bundle("umd", "table.bundle.min.js", true),
                bundle("es", "table.bundle.esm.js"),
                bundle("es", "table.bundle.esm.min.js", true),
                bundle("cjs", "table.bundle.cjs"),
            ],
        },
    },
});
