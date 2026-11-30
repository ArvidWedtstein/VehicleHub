import { test as base, Page } from "@playwright/test";
import { getTestSession } from "../../auth";

const CHUNK_SIZE = 3180;

export const test = base.extend<{ authenticatedPage: Page }>({
  authenticatedPage: async ({ page }, use) => {
    const session = await getTestSession();

    const projectRef = new URL(
      process.env.NUXT_PUBLIC_SUPABASE_URL!,
    ).hostname.split(".")[0];
    const storageKey = `sb-${projectRef}-auth-token`;

    const encodedValue =
      "base64-" + Buffer.from(JSON.stringify(session)).toString("base64url");

    const domain = new URL(
      process.env.PLAYWRIGHT_BASE_URL ??
        process.env.NUXT_PUBLIC_BASE_URL ??
        "http://localhost:3000",
    ).hostname;

    const chunks = Math.ceil(encodedValue.length / CHUNK_SIZE);

    const cookies =
      chunks === 1
        ? [
            {
              name: storageKey,
              value: encodedValue,
              domain,
              path: "/",
              sameSite: "Lax" as const,
              secure: false,
            },
          ]
        : Array.from({ length: chunks }, (_, i) => ({
            name: `${storageKey}.${i}`,
            value: encodedValue.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE),
            domain,
            path: "/",
            sameSite: "Lax" as const,
            secure: false,
          }));

    await page.context().addCookies(cookies);

    await use(page);
  },
});
