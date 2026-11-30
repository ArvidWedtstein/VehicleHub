import { expect, Page, TestInfo } from "@playwright/test";
import { test } from "./fixtures/authenticated";
import { getTestSession, supabaseAdmin } from "../auth";

const TEST_VEHICLE_ID = 9;
const EXPENSES_URL = `/vehicles/${TEST_VEHICLE_ID}/expenses`;

test.describe("Expense Dialog", () => {
  let expenseCost: number;

  test.beforeEach(async ({ authenticatedPage: page }) => {
    expenseCost = Date.now() + Math.floor(Math.random() * 1000);

    page.on("pageerror", (err) => console.error("HYDRATION/PAGE ERROR:", err));
    await page.goto(EXPENSES_URL, { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(/Expenses/);
  });

  test.afterEach(async () => {
    const { error } = await supabaseAdmin
      .from("VehicleExpenses")
      .delete()
      .eq("vehicle_id", TEST_VEHICLE_ID)
      .eq("createdby_id", process.env.TEST_USER_ID!)
      .eq("cost", expenseCost);

    if (error) {
      console.warn(`Expense cleanup failed: ${error.message}`);
    }
  });

  async function openExpenseDialog(page: Page, testInfo: TestInfo) {
    page.on("pageerror", (err) => console.error("PAGE ERROR:", err));
    page.on("console", (msg) => {
      if (msg.type() === "error") console.error("CONSOLE ERROR:", msg.text());
    });

    const addExpenseButton = page.getByTestId("add-expense");
    const dialog = page.getByRole("dialog");

    await expect(addExpenseButton).toBeVisible({ timeout: 10_000 });
    await addExpenseButton.click();
    await expect(dialog).toBeVisible({ timeout: 15_000 });

    return dialog;
  }

  test("shows validation errors on empty submit", async ({
    authenticatedPage: page,
  }, testInfo) => {
    const dialog = await openExpenseDialog(page, testInfo);

    await dialog.getByRole("button", { name: "Create" }).click();

    await expect(dialog.getByText("Cost is required")).toBeVisible();
    // Dialog must stay open so the user can correct the form.
    await expect(dialog).toBeVisible();
  });

  test("creates an expense", async ({ authenticatedPage: page }, testInfo) => {
    const dialog = await openExpenseDialog(page, testInfo);
    await expect(dialog.getByTestId("vehicle-expense-form")).toBeVisible();

    const amount = dialog.getByLabel("Amount");
    await expect(amount).toBeEditable();
    await dialog.getByLabel("Amount").fill("100");
    await dialog.getByLabel("Cost").fill(expenseCost.toString());

    await dialog.getByRole("button", { name: "Create" }).click();

    await expect(page.getByText("Successfully created expense")).toBeVisible();
    await expect(dialog).toBeHidden();
  });
});
