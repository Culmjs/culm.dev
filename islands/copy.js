// The copy button on /start: puts the `text` setting on the clipboard. With scripts off, the island's fallback (a link to llms.txt) stays.
export default function (el, s) {
  const b = document.createElement('button')
  b.type = 'button'
  b.textContent = s.label
  b.setAttribute('aria-live', 'polite')
  b.style.cssText = 'font:inherit;font-size:16px;font-weight:700;padding:14px 22px;border:0;border-radius:0;background:#FF9400;color:#262626;cursor:pointer'
  b.onclick = () =>
    navigator.clipboard.writeText(s.text).then(
      () => { b.textContent = 'Copied'; setTimeout(() => (b.textContent = s.label), 2000) },
      () => { b.textContent = 'Open the prompt and select it' },
    )
  el.replaceChildren(b)
}
