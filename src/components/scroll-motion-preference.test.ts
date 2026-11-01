import { describe, expect, it, vi } from "vitest";
import { runWhileMotionAllowed } from "./scroll-motion-preference";

function preference(initiallyReduced: boolean) {
  let listener: (() => void) | undefined;
  const query = {
    matches: initiallyReduced,
    addEventListener: vi.fn((_type: "change", callback: () => void) => {
      listener = callback;
    }),
    removeEventListener: vi.fn((_type: "change", callback: () => void) => {
      if (listener === callback) listener = undefined;
    }),
    change(reduced: boolean) {
      query.matches = reduced;
      listener?.();
    },
  };
  return query;
}

describe("scroll motion preference", () => {
  it("stops active motion when reduced motion is enabled and restarts it when disabled", () => {
    const query = preference(false);
    const deactivate = vi.fn();
    const activate = vi.fn(() => deactivate);
    const dispose = runWhileMotionAllowed(query, activate);

    expect(activate).toHaveBeenCalledTimes(1);
    query.change(true);
    expect(deactivate).toHaveBeenCalledTimes(1);
    query.change(true);
    expect(deactivate).toHaveBeenCalledTimes(1);
    query.change(false);
    expect(activate).toHaveBeenCalledTimes(2);

    dispose();
    expect(deactivate).toHaveBeenCalledTimes(2);
    query.change(false);
    expect(activate).toHaveBeenCalledTimes(2);
    expect(query.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });

  it("keeps motion inactive when the page starts with reduced motion", () => {
    const query = preference(true);
    const deactivate = vi.fn();
    const activate = vi.fn(() => deactivate);
    const dispose = runWhileMotionAllowed(query, activate);

    expect(activate).not.toHaveBeenCalled();
    query.change(false);
    expect(activate).toHaveBeenCalledTimes(1);
    dispose();
    expect(deactivate).toHaveBeenCalledTimes(1);
  });
});
