import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import HealthCheck from "../HealthCheck";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  cleanup();
});

describe("HealthCheck", () => {
  it("renders loading state initially", () => {
    render(<HealthCheck />);
    expect(
      screen.getByText("Verifying system architecture integrity..."),
    ).toBeDefined();
    expect(document.querySelector(".loading-spinner")).toBeDefined();
  });

  it("renders health data on successful fetch", async () => {
    const mockData = {
      status: "ok",
      database: "connected",
      timestamp: "2024-01-15T12:00:00Z",
    };
    const mockResponse = { ok: true, json: () => Promise.resolve(mockData) };
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      mockResponse as Response,
    );

    render(<HealthCheck />);
    vi.advanceTimersByTime(800);
    await vi.waitFor(() => {
      expect(screen.getByText("System Operational")).toBeDefined();
    });

    expect(screen.getByText("CONNECTED")).toBeDefined();
    expect(screen.getByText("Rails 8.0 (API)")).toBeDefined();
    expect(screen.getByText("Vite Ruby (React TS)")).toBeDefined();
    expect(screen.getByText(/Last handshake/)).toBeDefined();
    expect(document.querySelector(".badge-success")).toBeDefined();
  });

  it("renders error state on failed fetch", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(
      new Error("Network failure"),
    );

    render(<HealthCheck />);
    vi.advanceTimersByTime(800);
    await vi.waitFor(() => {
      expect(screen.getByText("System Offline")).toBeDefined();
    });

    expect(screen.getByText(/Network failure/)).toBeDefined();
    expect(document.querySelector(".badge-error")).toBeDefined();
  });

  it("renders error message for non-Error rejection", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce("Plain string error");

    render(<HealthCheck />);
    vi.advanceTimersByTime(800);
    await vi.waitFor(() => {
      expect(screen.getByText("System Offline")).toBeDefined();
    });

    expect(screen.getByText(/Plain string error/)).toBeDefined();
  });

  it("renders error state on non-ok response", async () => {
    const mockResponse = {
      ok: false,
      status: 503,
      json: () => Promise.resolve({}),
    };
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      mockResponse as Response,
    );

    render(<HealthCheck />);
    vi.advanceTimersByTime(800);
    await vi.waitFor(() => {
      expect(screen.getByText(/HTTP 503/)).toBeDefined();
    });
  });

  it("cleans up timeout on unmount", () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
    const { unmount } = render(<HealthCheck />);
    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it("does not fetch when unmounted before timeout fires", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { unmount } = render(<HealthCheck />);
    unmount();
    vi.advanceTimersByTime(800);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("formats timestamp correctly", async () => {
    const mockData = {
      status: "ok",
      database: "connected",
      timestamp: "2024-01-15T12:00:00Z",
    };
    const mockResponse = { ok: true, json: () => Promise.resolve(mockData) };
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      mockResponse as Response,
    );

    render(<HealthCheck />);
    vi.advanceTimersByTime(800);
    await vi.waitFor(() => {
      expect(screen.getByText(/Last handshake/)).toBeDefined();
    });

    const formatted = new Date("2024-01-15T12:00:00Z").toLocaleTimeString();
    expect(screen.getByText(`Last handshake: ${formatted}`)).toBeDefined();
  });
});
