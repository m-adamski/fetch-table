import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { handleRequest } from "../test/support/mock-api.ts";

/**
 * Serves the mock API from the development server, so requests are visible in the browser's network panel.
 */
function mockApi(): Plugin {
    return {
        name: "mock-api",
        configureServer(server) {
            server.middlewares.use("/api/users", async (request, response, next) => {
                try {
                    const chunks: Buffer[] = [];

                    for await (const chunk of request) {
                        chunks.push(chunk);
                    }

                    const result = await handleRequest(new Request(new URL(request.originalUrl!, "http://localhost"), {
                        method: request.method,
                        headers: request.headers as Record<string, string>,
                        body: request.method === "POST" ? Buffer.concat(chunks) : undefined,
                    }));

                    response.writeHead(result.status, { "Content-Type": "application/json" });
                    response.end(await result.text());
                } catch (error) {
                    next(error);
                }
            });
        },
    };
}

export default defineConfig({
    plugins: [ tailwindcss(), mockApi() ],
    server: {
        // The playground imports the library directly from the src directory
        fs: { allow: [ ".." ] },
    },
});
