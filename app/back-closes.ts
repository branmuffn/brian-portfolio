// The phone's Back closes an open panel instead of leaving the site (2026-12-24: in Firefox it left). Opening adds one step to
// the browser's history; Back takes it away and closes the panel. Closed any other way, the step is taken out again.
// Every step has its own number, so one left over from before a reload is never mistaken for this panel's (2026-12-31).
// Returns what to call once the panel is closed; it is done when the step is out.
let last = 0;

// Next keeps its own things in the state, so only the panel's part changes.
if (typeof window !== "undefined" && window.history.state?.panel) window.history.replaceState({ ...window.history.state, panel: undefined }, "");

export function backCloses(close: () => void): () => Promise<void> {
  const mine = (last = Math.max(Date.now(), last + 1));
  window.history.pushState({ ...window.history.state, panel: mine }, "");
  const onPop = () => {
    if (window.history.state?.panel === mine) return; // a step left by a panel closed a moment ago: this one stays open
    window.removeEventListener("popstate", onPop);
    close();
  };
  window.addEventListener("popstate", onPop);
  return () => {
    window.removeEventListener("popstate", onPop);
    if (window.history.state?.panel !== mine) return Promise.resolve();
    return new Promise((done) => {
      // The browser puts the old scroll place back just after this event; a jump must come later than that.
      window.addEventListener("popstate", () => setTimeout(done, 80), { once: true });
      window.history.back();
    });
  };
}
