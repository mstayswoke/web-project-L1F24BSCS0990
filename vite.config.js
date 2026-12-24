import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

// Build all the existing HTML pages along with the React dashboard.
export default defineConfig({
    base: "./",
    build: {
        rollupOptions: {
            input: Object.fromEntries(
                ["index", "register", "login", "dashboard", "add-item", "recover", "media", "admin-dashboard"]
                    .map(page => [page, resolve(root, page + ".html")])
            )
        }
    }
});
