"use strict";

const siteMain = document.querySelector("#main");
const siteViews = [...siteMain.querySelectorAll(":scope > header, :scope > section")];
const navLinks = [...document.querySelectorAll(".nav nav a, .nav a.brand")];
const atlasSection = document.querySelector("#atlas");
const atlasHeading = document.querySelector("#atlas-heading");
const atlasBack = atlasSection.querySelector(".route-back");
const atlasListTools = atlasSection.querySelectorAll(".atlas-tools, .atlas-status, .atlas-footer");
const advancedSection = document.querySelector("#advanced");
const lessonTools = advancedSection.querySelectorAll(".lesson-tracks, #guide-lessons, .region-link");
const regionBack = advancedSection.querySelector(".route-back");
const usGuide = document.querySelector("#us-regions");
const learnNav = document.querySelector("#learn-nav");
const toolsNav = document.querySelector("#tools-nav");
const compareView = document.querySelector("#compare");
const practiceView = document.querySelector("#practice");
const learnRoutes = new Set(["clues", "advanced"]);
const mainRoutes = new Set(siteViews.map(view => view.id));
const siteTitle = document.title;

function markCurrentLinks(links, destination) {
  for (const link of links) {
    if (link.hash === `#${destination}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function renderSiteView(event) {
  const hash = window.location.hash;
  const fragment = hash.slice(1);
  const country = showCountryGuide(hash);
  const lesson = revealLinkedLesson();
  const us = fragment === "us-regions";
  const tool = fragment === "practice" ? "practice" : "compare";
  const viewId = country ? "atlas" : lesson || us ? "advanced"
    : ["features", "compare", "practice"].includes(fragment) ? "features"
    : mainRoutes.has(fragment) ? fragment : "home";

  for (const view of siteViews) view.hidden = view.id !== viewId;
  const inHandbook = learnRoutes.has(viewId);
  const inTools = viewId === "features";
  const navDestination = inHandbook ? "clues" : inTools ? "compare" : viewId;
  learnNav.hidden = !inHandbook;
  toolsNav.hidden = !inTools;
  markCurrentLinks(navLinks, navDestination);
  markCurrentLinks(learnNav.querySelectorAll("a"), viewId);
  markCurrentLinks(toolsNav.querySelectorAll("a"), tool);

  atlasHeading.hidden = Boolean(country);
  atlasBack.hidden = !country;
  for (const element of atlasListTools) element.hidden = Boolean(country);
  atlasSection.classList.toggle("country-view", Boolean(country));

  for (const element of lessonTools) element.hidden = us;
  regionBack.hidden = !us;
  usGuide.hidden = !us;

  compareView.hidden = tool !== "compare";
  practiceView.hidden = tool !== "practice";
  const primaryView = inTools ? (tool === "compare" ? compareView : practiceView) : document.getElementById(viewId);
  const heading = country?.querySelector(".country-name strong") ?? lesson?.querySelector("summary")
    ?? (us ? usGuide.querySelector("h3") : primaryView.querySelector("h1, h2"));
  document.title = viewId === "home" ? siteTitle : `${heading.textContent.trim()} · ${siteTitle}`;
  if (viewId === "home" && event) setPlaying(!reduceMotion.matches);
  requestAnimationFrame(() => {
    if (window.location.hash !== hash) return;
    if (fragment === "sources") {
      document.querySelector("#sources").scrollIntoView({behavior: "instant"});
      return;
    }
    if (event) {
      const focusTarget = country?.querySelector("summary") ?? heading;
      if (!focusTarget.matches("summary")) focusTarget.tabIndex = -1;
      focusTarget.focus({preventScroll: true});
    }
    if (lesson) lesson.scrollIntoView({behavior: "instant", block: "start"});
    else window.scrollTo({top: 0, behavior: "instant"});
  });
}

document.querySelector("#home-search").addEventListener("submit", event => {
  event.preventDefault();
  selectAtlasView("all");
  search.value = document.querySelector("#home-query").value.trim();
  resetCatalogPage();
  window.location.hash = "atlas";
});

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  siteMain.focus();
  siteMain.scrollIntoView({behavior: "instant"});
});
window.addEventListener("hashchange", renderSiteView);
renderSiteView();
