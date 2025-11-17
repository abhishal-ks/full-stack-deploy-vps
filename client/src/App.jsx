import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => {
        console.error('Error in fetching message, MAN:', err)
      });
  }, [])

  return (
    <>
      <h1 style={{
        fontFamily: "'Noto Serif JP', serif",
        color: '#b22222',
        textShadow: '2px 2px 6px #000',
        letterSpacing: '2px'
      }}>
        🈶 RytShark Code の道へようこそ 🈶
      </h1>

      <h2 style={{
        fontFamily: "'Noto Serif JP', serif",
        color: '#e0e0e0',
        backgroundColor: '#1c1c1c',
        padding: '10px 20px',
        border: '2px solid #b22222',
        borderRadius: '8px',
        display: 'inline-block'
      }}>
        ⚔️ データの刻印: {message}
      </h2>

      <p style={{
        fontFamily: "'Noto Serif JP', serif",
        color: '#888',
        marginTop: '10px'
      }}>
        ― 武士の如く、コードに忠を尽くせ ―
      </p>
    </>
  );

}

export default App
