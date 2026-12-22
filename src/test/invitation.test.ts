import { afterEach, describe, expect, it, vi } from "vitest";
import { DESTINATION, startInvitationTimer } from "@/lib/invitation";
describe("Landing page invitation", () => {
  afterEach(() => vi.useRealTimers());
  it("opens once after 20 seconds, not earlier", () => {
    vi.useFakeTimers(); const show = vi.fn(); startInvitationTimer(show);
    vi.advanceTimersByTime(19_999); expect(show).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1); expect(show).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(60_000); expect(show).toHaveBeenCalledTimes(1);
  });
  it("cancels the invitation when leaving the page", () => {
    vi.useFakeTimers(); const show = vi.fn(); const cancel = startInvitationTimer(show); cancel();
    vi.advanceTimersByTime(20_000); expect(show).not.toHaveBeenCalled();
  });
  it("uses the exact redirect provided by the owner", () => {
    expect(DESTINATION).toBe("https://analise.click/a/5y2vS0pojS41PZ");
  });
});
