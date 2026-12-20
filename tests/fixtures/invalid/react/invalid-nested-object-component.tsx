function Parent() {
  const sections = {
    children: function Child() {
      return <div />
    },
  }
  return <sections.children />
}

export { Parent }
