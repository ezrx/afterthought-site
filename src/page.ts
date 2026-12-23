import { content, LINKEDIN, type Lang } from './content'
import { graphSvg } from './graph'

export const READERS = ['Claude', 'Codex', 'Gemini CLI', 'Cursor']

const t = (s: string) => s.replace(/`([^`]+)`/g, '<code>$1</code>')
const ps = (list: string[]) => list.map((s) => `<p>${t(s)}</p>`).join('')
const kinds = (list: string[][]) =>
  `<ul class="kinds">${list.map(([k, name, text]) => `<li class="kind kind--${k}"><strong>${name}</strong> ${text}</li>`).join('')}</ul>`

const logo = `<svg viewBox="70 90 370 350" width="26" height="25" aria-hidden="true"><g stroke="#8c9692" stroke-width="12"><path d="M214 292 318 166M214 292H384M318 166 384 292M318 166 236 128"/></g><circle cx="112" cy="408" r="16" fill="#a3aba8"/><circle cx="156" cy="356" r="22" fill="#a3aba8"/><circle cx="214" cy="292" r="42" fill="#3f86d2"/><circle cx="318" cy="166" r="54" fill="#eeae1f"/><circle cx="384" cy="292" r="36" fill="#3d9a45"/><circle cx="236" cy="128" r="26" fill="#e36c33"/></svg>`

export function renderPage(html: string, lang: Lang): string {
  const c = content[lang]
  const beta = '<span class="beta">beta</span>'
  const langs = lang === 'en'
    ? '<span aria-current="true">EN</span><a href="./id/" lang="id" hreflang="id" aria-label="Bahasa Indonesia">ID</a>'
    : '<a href="../" lang="en" hreflang="en" aria-label="English">EN</a><span aria-current="true">ID</span>'

  // data-state numbers match the scene states in src/states.ts
  const page = `
<a class="skip" href="#why">${c.skip}</a>
<header class="top">
  <a class="brand" href="#top">${logo}<span>AfterThought</span></a>
  <nav aria-label="AfterThought">
    <a href="#why">${c.nav.why}</a><a href="#how">${c.nav.how}</a><a href="#team">${c.nav.team}</a><a href="#faq">${c.nav.faq}</a>
  </nav>
  <div class="langs">${langs}</div>
</header>
<div class="stage" aria-hidden="true">
  ${graphSvg()}
  <canvas></canvas>
  <div class="labels"></div>
  <div class="reader"><span>${c.context.reader}</span><ol>${READERS.map((r) => `<li>${r}</li>`).join('')}</ol></div>
</div>
<main id="top">
  <section class="hero" data-state="0">
    <h1>${c.hero.h}</h1>
    <p class="lead">${c.hero.p}</p>
    <a class="button" href="#how">${c.hero.cta}</a>
  </section>
  <section id="why" data-state="1"><h2>${c.why.h}</h2>${ps(c.why.p)}</section>
  <section data-state="2"><h2>${c.what.h}</h2><p>${c.what.p}</p>${kinds(c.what.parts)}</section>
  <section class="hold" data-state="3"><div><h2>${c.linked.h}</h2><p>${c.linked.p}</p>${kinds(c.linked.parts)}</div></section>
  <section class="hold" data-state="4"><div><h2>${c.context.h}</h2><p>${c.context.p}</p><p class="note">${c.context.note}</p></div></section>
  <section id="how" class="how">
    <h2>${c.how.h}</h2>
    <ol class="steps">${c.how.steps.map(([h, p], i) => `<li data-state="${5 + i}"><h3>${h}</h3><p>${t(p)}</p></li>`).join('')}</ol>
    <p>${t(c.how.p)}</p><p class="note">${c.how.note}</p>
  </section>
  <section id="team" data-state="8">
    <h2>${c.team.h} ${beta}</h2><p>${c.team.p}</p><p>${c.team.choose}</p>
    <dl class="path">${c.team.path.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <ul class="plain">${c.team.list.map((s) => `<li>${s}</li>`).join('')}</ul>
    <p>${c.team.after}</p><p class="note">${c.team.note}</p>
  </section>
  <section data-state="9">
    <h2>${c.roles.h} ${beta}</h2><p>${c.roles.p}</p>
    <dl class="talk">${c.roles.chat.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <p>${c.roles.after}</p><p class="note">${c.roles.note}</p>
  </section>
  <section data-state="10"><h2>${c.yours.h}</h2>${ps(c.yours.p)}</section>
  <section id="faq" data-state="11"><h2>${c.faq.h}</h2>
    <dl class="faq">${c.faq.items.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl>
  </section>
  <section class="close" data-state="12"><h2>${c.close.h}</h2>${ps(c.close.p)}
    <a class="button" href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">${c.close.cta}</a>
    <footer>© 2026 AfterThought · ${c.footer} <a href="https://github.com/ezrx" target="_blank" rel="noopener noreferrer">ezrx</a></footer>
  </section>
</main>`

  return html.replaceAll('<!--title-->', c.title).replaceAll('<!--description-->', c.description).replace('<!--page-->', () => page)
}
