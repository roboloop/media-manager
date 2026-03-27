const keys = [
  'Shift+Ctrl',
  'Shift+Alt',
  'Shift+Meta',
]

function* genKeyBinding(total: number): Generator<string, void, unknown> {
  for (let i = 0; i < total; i++) {
    const index = i / 10
    const number = i % 10

    const key = index >= keys.length ? '' : `${keys[index]}+${number}`

    yield key
  }
}
