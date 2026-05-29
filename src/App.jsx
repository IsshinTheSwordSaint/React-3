import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import DateTimeCard from './components/DateTimeCard'
import CodeSnippet from './components/CodeSnippet'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <DateTimeCard dateTime={new Date()} />
        <br />
        <br />
        <CodeSnippet title="Zadanie 3.4" language="JavaScript" />
    </>
  )
}

export default App
