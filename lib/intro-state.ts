/** Resets on full page load. True once user has navigated away from home. */
let hasNavigatedAwayFromHome = false;

export function getHasNavigatedAwayFromHome(): boolean {
  return hasNavigatedAwayFromHome;
}

export function setHasNavigatedAwayFromHome(): void {
  hasNavigatedAwayFromHome = true;
}
