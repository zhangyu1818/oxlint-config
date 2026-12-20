const foo = () => {}

const handle = (kind) => {
  switch (kind) {
    case 1:
      foo()
      return
    case 2:
      return
    default:
      foo()
  }
}

export { handle }
