// A tap on a project card before the page's script has arrived did nothing (on a slow line that is a second or more after the
// cards can be seen). This tiny script comes with the page itself: until a card is ready (data-ready, set by ClickableCard), it
// opens and closes the card's panel in the plain way. ClickableCard then takes over the panel that is already open.
export const earlyTaps = `(function(d){d.addEventListener("click",function(e){var t=e.target,o=t.closest("dialog[open]"),c=t.closest("article"),p=c&&c.querySelector("dialog");
if(!p||"ready"in c.dataset)return;
if(o){if(t.closest("[data-close]"))o.close();return}
if(t.closest("a")||t.closest("button")&&!t.closest("[data-open-details]"))return;
d.documentElement.style.overflow="hidden";p.addEventListener("close",function(){d.documentElement.style.overflow=""},{once:true});p.showModal()},true)})(document)`;
