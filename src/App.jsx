import { useEffect, useState } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'

function Home() {
  const [count, setCount] = useState(5)
  const navigate = useNavigate()

  useEffect(() => {
    if (count === 0) {
      navigate('/done')
      return
    }

    const timerId = setTimeout(() => {
      setCount((current) => current - 1)
    }, 1000)

    return () => clearTimeout(timerId)
  }, [count, navigate])

  return (
    <main className="page">
      <h1 className="title">Countdown</h1>
      <p className="subtitle">Redirecting when the timer hits zero.</p>
      <div className="count">{count}</div>
      <p className="note">
        After the countdown, you will be sent to another route.
      </p>
    </main>
  )
}

function Done() {
  return (
    <main className="page">
      <h1 className="title">Arrived</h1>
      <p className="subtitle">The countdown finished and routed here.</p>
      <Link className="link" to="/">
        Restart countdown
      </Link>
    </main>
  )
}

function NotFound() {
  return (
    <main className="page">
      <h1 className="title">404</h1>
      <p className="subtitle">That route does not exist.</p>
      <Link className="link" to="/">
        Back home
      </Link>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/done" element={<Done />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
