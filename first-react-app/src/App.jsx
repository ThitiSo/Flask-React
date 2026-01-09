import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(5);

  return (
    <>
      <button onClick={() => {setCount(count - 1)}}>-1</button>

      &nbsp;&nbsp;&nbsp;
      {count} 
      &nbsp;&nbsp;&nbsp;
      <button onClick={() => {setCount(count +1)}}>+1</button>

      <br />
      Bar: {count > 0 ? "*".repeat(count) : "(empty)"}
      <br />
      {count > 10 ? (
        <>
          high
          <button>reset</button>
        </>
      ) : (
        <>low</>
      )}
    </>
  )
}

export default App
