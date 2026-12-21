import { defineConfig } from "vitest/config";

export default defineConfig({

    test: {

        environment: "node",

        setupFiles: ["./tests/setup.ts"],

        testTimeout: 15000,

        hookTimeout: 15000,

        coverage: {

            provider: "v8",

            reporter: [

                "text",

                "html",

                "json-summary"
            ],

            reportsDirectory: "./coverage",

            include: [

                "src/**/*.ts"
            ],

            exclude: [

                "src/generated/**",

                "src/**/*.d.ts"
            ]
        }
    }
})