// functions that turn data into HTML strings. everything from the data goes through esc().

import { GROUPS } from "./coverage.js";
import { GROUP_LABEL, GROUP_SHORT, TAGS_EN, TEXT } from "./i18n.js";
import { esc, percent, safeUrl, timeAgo } from "./util.js";

export function coverageBar(story, lang) {
  const label = GROUPS.map((g) => `${GROUP_SHORT[lang][g]} ${percent(story.percents[g], lang)}`).join(", ");
  const segments = GROUPS.map(
    (g) => `<span class="${g}" style="width:${story.percents[g].toFixed(2)}%" title="${esc(
      `${GROUP_SHORT[lang][g]}: ${percent(story.percents[g], lang)}`
    )}"></span>`
  ).join("");
  return `<div class="cover-bar" role="img" aria-label="${esc(label)}">${segments}</div>`;
}

function image(url, className) {
  const src = safeUrl(url) || "img/placeholder.svg";
  return `<div class="${className}"><img src="${esc(src)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></div>`;
}

function meta(story, lang) {
  return `<span class="where">${esc(TEXT[lang].sources(story.total))} · ${esc(timeAgo(new Date(story.latest).toISOString(), lang))}</span>`;
}

export const tagLabel = (tag, lang) => (lang === "en" && TAGS_EN[tag]) || tag;

const href = (story) => `#/s/${encodeURIComponent(story.id)}`;

export function storyLead(story, lang) {
  return `<a class="lead" href="${href(story)}">
    ${image(story.image, "wide-img")}
    <h2>${esc(story.title[lang])}</h2>
    ${coverageBar(story, lang)}
    ${meta(story, lang)}
  </a>`;
}

export function storyRow(story, lang) {
  return `<li class="row"><a href="${href(story)}">
    <div class="row-title"><h3>${esc(story.title[lang])}</h3>${image(story.image, "thumb")}</div>
    ${coverageBar(story, lang)}
    ${meta(story, lang)}
  </a></li>`;
}

function blindspotItem({ story, share }, group, lang) {
  const label = group === "opposition" ? TEXT[lang].oppCoverage : TEXT[lang].progovCoverage;
  return `<li class="row"><a href="${href(story)}">
    <h4>${esc(story.title[lang])}</h4>
    ${coverageBar(story, lang)}
    <span class="where">${esc(percent(share, lang))} ${esc(label)}</span>
  </a></li>`;
}

export function blindspotList(items, group, lang) {
  const t = TEXT[lang];
  const heading = group === "opposition" ? t.missedByOpposition : t.missedByProgov;
  const emptyText = group === "opposition" ? t.noOppMiss : t.noProgovMiss;

  let body;
  if (!items.length) {
    body = `<p class="muted">${esc(emptyText)}</p>`;
  } else {
    body = `<ul class="list">${items.slice(0, 4).map((item) => blindspotItem(item, group, lang)).join("")}</ul>`;
    const rest = items.slice(4);
    if (rest.length) {
      body += `<details>
        <summary>${esc(t.moreBlindspots)} <span class="score">${rest.length}</span></summary>
        <ul class="list">${rest.map((item) => blindspotItem(item, group, lang)).join("")}</ul>
      </details>`;
    }
  }
  return `<section><h3 class="${group}"><i class="dot"></i>${esc(heading)}</h3>${body}</section>`;
}

function articleItem(a, lang) {
  const link = safeUrl(a.l);
  const inner = `<span class="src">${esc(a.s)}</span>
    <span class="hl">${esc(a.t)}</span>
    <time datetime="${esc(a.d)}">${esc(timeAgo(a.d, lang))}</time>`;
  return link
    ? `<li><a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${inner}</a></li>`
    : `<li><div>${inner}</div></li>`;
}

/** the story dialog: summary, coverage and the three columns of headlines. */
export function storyView(story, windowLabel, activeGroup, lang) {
  const t = TEXT[lang];
  const byGroup = Object.fromEntries(GROUPS.map((g) => [g, []]));
  for (const a of [...story.articles].sort((x, y) => Date.parse(y.d) - Date.parse(x.d))) {
    byGroup[a.g]?.push(a);
  }

  const legend = GROUPS.map(
    (g) => `<li class="${g}"><span class="dot"></span>${esc(GROUP_LABEL[lang][g])}
      <b>${esc(percent(story.percents[g], lang))}</b>
      <small>${esc(t.sources(story.counts[g]))}</small></li>`
  ).join("");

  const tabs = GROUPS.map(
    (g) => `<button type="button" role="tab" class="${g}" data-group="${g}"
      aria-selected="${g === activeGroup}">${esc(GROUP_SHORT[lang][g])} <small>${byGroup[g].length}</small></button>`
  ).join("");

  const columns = GROUPS.map(
    (g) => `<section class="col ${g}${g === activeGroup ? " active" : ""}" data-group="${g}">
      <h4><span class="dot"></span>${esc(GROUP_LABEL[lang][g])} <small>${esc(t.articles(byGroup[g].length))}</small></h4>
      ${byGroup[g].length
        ? `<ul>${byGroup[g].map((a) => articleItem(a, lang)).join("")}</ul>`
        : `<p class="muted">${esc(t.noArticles)}</p>`}
    </section>`
  ).join("");

  const tags = story.tags.length ? `<span>${story.tags.map((tag) => esc(tagLabel(tag, lang))).join(" ")}</span>` : "";

  return `
    <h2 id="story-title">${esc(story.title[lang])}</h2>
    <p class="where">${esc(windowLabel)} · ${esc(t.sources(story.total))} · ${esc(t.articles(story.articles.length))} ${tags}</p>
    ${story.summary[lang] ? `<p class="summary">${esc(story.summary[lang])}</p>` : ""}
    <ul class="legend">${legend}</ul>
    ${coverageBar(story, lang)}
    <h3>${esc(t.headlines)}</h3>
    <div class="group-tabs seg" role="tablist">${tabs}</div>
    <div class="columns">${columns}</div>`;
}
