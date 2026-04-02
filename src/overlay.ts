interface IinaWebView {
  onMessage(name: string, callback: (data: any) => void): void
  postMessage(name: string, data?: any): void
}

const webview = (globalThis as unknown as {iina: IinaWebView}).iina

function renderTags(allTags: string[], fileTags: string[]): void {
  const ol = document.querySelector('ol')!
  ol.innerHTML = ''

  const fileTagSet = new Set(fileTags)

  for (const tag of allTags) {
    const li = document.createElement('li')
    li.toggleAttribute('data-clickable')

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

    li.append(checkbox, label)
    ol.appendChild(li)
  }
}

webview.onMessage("tags", ({allTags, fileTags}: {allTags: string[], fileTags: string[]}) => {
  renderTags(allTags, fileTags)
})
webview.postMessage("ready")
