export const DESTINATION = "https://analise.click/a/5y2vS0pojS41PZ";
export function startInvitationTimer(show: () => void) {
  const timer = setTimeout(show, 20_000);
  return () => clearTimeout(timer);
}
