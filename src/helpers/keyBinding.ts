
export function* createKeyBindingGenerator(keyBindingPrefixes: string[], total: number): Generator<string, void, unknown> {
  for (let i = 0; i < total; i++) {
    const index = Math.floor(i / 10)
    const number = (i + 1) % 10

    const key = index >= keyBindingPrefixes.length ? '' : `${keyBindingPrefixes[index]}+${number}`

    yield key
  }
}
