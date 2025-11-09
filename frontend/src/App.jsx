import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch("http://localhost:5000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => {
        console.error("Error fetching message: ", err);
      });
  }, []);


  return (
    <>
      <h1>Welcome to the frontend!</h1>
      <p>Data: {message}</p>
    </>
  )
}

export default App
