interface IinaWebView {
  onMessage(name: string, callback: (data: any) => void): void
  postMessage(name: string, data?: any): void
}

const webview = (globalThis as unknown as {iina: IinaWebView}).iina

function abbreviateKeyBinding(kb: string): string {
  if (kb === '') return ''
  const parts = kb.split('+')
  const last = parts.pop()!
  const abbreviated = parts.map(p => p[0].toUpperCase())
  abbreviated.push(last)
  return abbreviated.join('+')
}

function renderTags(allTags: string[], fileTags: string[], keyBindings: string[]): void {
  const ul = document.querySelector('ul')!
  ul.innerHTML = ''

  const fileTagSet = new Set(fileTags)

  for (let i = 0; i < allTags.length; i++) {
    const tag = allTags[i]
    const kb = keyBindings[i] ?? ''

    const li = document.createElement('li')
    li.toggleAttribute('data-clickable')

    const hotkey = document.createElement('span')
    hotkey.className = 'hotkey'
    hotkey.textContent = abbreviateKeyBinding(kb)

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.id = `item-${tag}`
    checkbox.checked = fileTagSet.has(tag)
    checkbox.toggleAttribute('data-clickable')
    checkbox.addEventListener('change', () => {
      webview.postMessage("toggle-tag", {tag})
    })

    const label = document.createElement('label')
    label.htmlFor = checkbox.id
    label.textContent = tag
    label.toggleAttribute('data-clickable')

    li.append(hotkey, checkbox, label)
    ul.appendChild(li)
  }
}

webview.onMessage("tags", ({allTags, fileTags, keyBindings}: {allTags: string[], fileTags: string[], keyBindings: string[]}) => {
  renderTags(allTags, fileTags, keyBindings)
})
webview.postMessage("ready")
