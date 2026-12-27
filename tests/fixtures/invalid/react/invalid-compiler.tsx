import { useEffect, useState } from 'react'

export const ImpureRender = () => {
  return <div>{Math.random()}</div>
}

export const StateInEffect = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    setCount(count + 1)
  }, [count])

  return <div>{count}</div>
}

export const StaticComponent = ({ label }) => {
  const Item = () => <li>{label}</li>

  return <Item />
}
