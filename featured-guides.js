"use strict";

// Each entry selects a country and a clue category from the atlas.
const featuredGuideSets = [
  [["TW", 2, "#country-tw-locate"], ["KE", 0], ["NZ", 4]],
  [["JP", 2, "#country-jp-locate"], ["GB", 3], ["BR", 0]],
  [["US", 4, "#us-regions"], ["IS", 4], ["ZA", 2]],
  [["TH", 2], ["SN", 2], ["AU", 3]],
  [["VU", 4], ["MX", 4], ["FR", 2]],
];
const featuredGuideIndex = new Map(countries.map(country => [country.code, country]));
const featuredGuideGrid = document.querySelector("#featured-guides");
const featuredGuideStatus = document.querySelector("#featured-status");
const nextFeaturedGuides = document.querySelector("#feature-next");
const featuredSetKey = "worldguessr:featured-set";
const [lastFeaturedSet] = readList("sessionStorage", featuredSetKey, index => quizIndexIn(featuredGuideSets, index), 1);
let featuredSet = lastFeaturedSet ?? Math.floor(Math.random() * featuredGuideSets.length);

function renderFeaturedGuides(announce = false) {
  const names = [];
  const cards = featuredGuideSets[featuredSet].map(([code, axis, link]) => {
    const country = featuredGuideIndex.get(code);
    names.push(country.name);
    return makeElement("a", {class: "quick-card", href: link ?? `#country-${code.toLowerCase()}`},
      makeElement("span", {class: "quick-kicker"}, regionNames[country.region]),
      makeElement("strong", null, country.name),
      makeElement("span", {class: "quick-copy"}, country.clues[axis].slice(0, 2).join(t("。", ". ")))
    );
  });
  featuredGuideGrid.replaceChildren(...cards);
  writeList("sessionStorage", featuredSetKey, [featuredSet]);
  if (announce) featuredGuideStatus.textContent = names.join(t("、", ", "));
}

nextFeaturedGuides.addEventListener("click", () => {
  featuredSet = (featuredSet + 1) % featuredGuideSets.length;
  renderFeaturedGuides(true);
});
renderFeaturedGuides();
nextFeaturedGuides.hidden = false;
