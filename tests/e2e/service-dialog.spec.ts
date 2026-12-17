import { expect, Page, TestInfo } from "@playwright/test";
import { test } from "./fixtures/authenticated";
import { getTestSession, supabaseAdmin } from "../auth";

const TEST_VEHICLE_ID = 9;
const SERVICES_URL = `/vehicles/${TEST_VEHICLE_ID}/services`;

test.describe("Service Dialog", () => {
  let serviceCost: number;

  test.beforeEach(async ({ authenticatedPage: page }) => {
    serviceCost = Date.now() + Math.floor(Math.random() * 1000);

    page.on("pageerror", (err) => console.error("HYDRATION/PAGE ERROR:", err));
    await page.goto(SERVICES_URL, { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(/Services/);
  });

  test.afterEach(async () => {
    const { error } = await supabaseAdmin
      .from("VehicleServiceLogs")
      .delete()
      .eq("vehicle_id", TEST_VEHICLE_ID)
      .eq("createdby_id", process.env.TEST_USER_ID!);

    if (error) {
      console.warn(`Service cleanup failed: ${error.message}`);
    }
  });

  const openServiceDialog = async (page: Page, testInfo: TestInfo) => {
    page.on("pageerror", (err) => console.error("PAGE ERROR:", err));
    page.on("console", (msg) => {
      if (msg.type() === "error") console.error("CONSOLE ERROR:", msg.text());
    });

    const addServiceButton = page.getByTestId("add-service");
    const dialog = page.getByRole("dialog");

    await expect(addServiceButton).toBeVisible({ timeout: 10_000 });
    await addServiceButton.click();
    await expect(dialog).toBeVisible({ timeout: 15_000 });

    return dialog;
  };

  test("shows validation errors on empty submit", async ({
    authenticatedPage: page,
  }, testInfo) => {
    const dialog = await openServiceDialog(page, testInfo);

    await dialog.getByRole("button", { name: "Create" }).click();

    await expect(dialog.getByText("Type is required")).toBeVisible();

    await expect(dialog).toBeVisible();
  });

  test("Creates a Service", async ({ authenticatedPage: page }, testInfo) => {
    const dialog = await openServiceDialog(page, testInfo);
    await expect(dialog.getByTestId("vehicle-service-form")).toBeVisible();

    const providerTestData = "Test Provider";
    const provider = dialog.getByLabel("Provider");
    await expect(provider).toBeEditable();
    await provider.fill(providerTestData.toString());
    await provider.blur();

    const cost = dialog.getByTestId("cost");
    await expect(cost).toBeEditable();
    await cost.fill(serviceCost.toString());
    await cost.blur();

    const notesTestData = "Test Service";
    const notes = dialog.getByLabel("Notes");
    await expect(notes).toBeEditable();
    await notes.fill(notesTestData);
    await notes.blur();

    const createServicePromise = page.waitForResponse(
      (response) =>
        response.url().includes(`/api/vehicles/${TEST_VEHICLE_ID}/services`) &&
        response.request().method() === "POST",
    );

    const createButton = dialog.getByRole("button", { name: "Create" });
    await expect(createButton).toBeEnabled();
    await createButton.click();

    const response = await createServicePromise;
    expect(response.ok()).toBe(true);

    const responseBody = await response.json();
    expect(responseBody).toMatchObject({
      id: expect.any(Number),
      vehicle_id: TEST_VEHICLE_ID,
      cost: serviceCost,
      currency: expect.any(String),
      date: expect.any(String),
      mileage: expect.any(Number),
      provider: providerTestData,
      notes: notesTestData,
    });

    expect(responseBody.id).toBeDefined();

    await expect(dialog).toBeHidden();
  });
});
