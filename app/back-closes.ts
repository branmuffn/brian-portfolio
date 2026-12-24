// The phone's Back closes an open panel instead of leaving the site (2026-12-24: in Firefox it left). Opening adds one step to
// the browser's history; Back takes it away and closes the panel. Closed any other way, the step is taken out again.
// Returns what to call once the panel is closed.
export function backCloses(close: () => void) {
  window.history.pushState({ ...window.history.state, panel: true }, "");
  const onPop = () => {
    if (window.history.state?.panel) return; // a step left by a panel closed a moment ago: this one stays open
    window.removeEventListener("popstate", onPop);
    close();
  };
  window.addEventListener("popstate", onPop);
  return () => {
    window.removeEventListener("popstate", onPop);
    if (window.history.state?.panel) window.history.back();
  };
}
