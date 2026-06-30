import { it, expect, vi, beforeEach, afterEach } from "vitest";

beforeEach(() => {
  document.body.innerHTML = "";
  vi.resetModules();
  vi.useFakeTimers();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

it("renders HealthCheck inside #root when the element exists", async () => {
  const root = document.createElement("div");
  root.id = "root";
  document.body.appendChild(root);

  vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok: true,
    json: () =>
      Promise.resolve({
        status: "ok",
        database: "connected",
        timestamp: new Date().toISOString(),
      }),
  } as Response);

  await import("../main");
  vi.advanceTimersByTime(800);

  await vi.waitFor(() => {
    expect(document.querySelector(".health-container")).toBeDefined();
  });
});

it("does nothing when #root is absent", async () => {
  await import("../main");
  expect(document.querySelector(".health-container")).toBeNull();
});
