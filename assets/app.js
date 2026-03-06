async function loadLinks() {
  const res = await fetch('./assets/links.json', { cache: 'no-store' })
  if (!res.ok) throw new Error(`Failed to load links.json: ${res.status}`)
  return res.json()
}

function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v)
    else n.setAttribute(k, String(v))
  }
  for (const c of children) {
    if (c == null) continue
    if (typeof c === 'string') n.appendChild(document.createTextNode(c))
    else n.appendChild(c)
  }
  return n
}

function normalize(s) {
  return String(s || '').toLowerCase().trim()
}

function render(data, query = '') {
  const root = document.getElementById('app')
  root.innerHTML = ''
  const q = normalize(query)

  for (const group of data.groups || []) {
    const items = (group.items || []).filter((it) => {
      if (!q) return true
      const blob = [it.title, it.desc, it.url].map(normalize).join(' ')
      return blob.includes(q)
    })
    if (items.length === 0) continue

    const cards = el(
      'div',
      { class: 'cards' },
      items.map((it) =>
        el('a', { class: 'card', href: it.url, target: '_blank', rel: 'noreferrer' }, [
          el('div', { class: 'card-title' }, [it.title || it.url]),
          it.desc ? el('div', { class: 'card-desc' }, [it.desc]) : null,
          el('div', { class: 'card-url' }, [it.url]),
        ])
      )
    )

    root.appendChild(
      el('section', { class: 'group' }, [
        el('h2', { class: 'group-title' }, [group.title || 'Links']),
        cards,
      ])
    )
  }
}

async function main() {
  const data = await loadLinks()
  document.getElementById('site-title').textContent = data.title || 'Nav'

  const input = document.getElementById('search')
  input.addEventListener('input', () => render(data, input.value))

  render(data, '')
}

main().catch((e) => {
  const root = document.getElementById('app')
  root.innerHTML = ''
  root.appendChild(el('pre', { class: 'error' }, [String(e?.stack || e)]))
})
