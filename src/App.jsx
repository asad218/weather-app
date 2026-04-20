import { useState } from 'react'
import Front  from './Front'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Front/>
    </>
  )
}

export default App
