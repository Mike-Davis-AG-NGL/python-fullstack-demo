// import React from 'react'

import axios from "axios"
import { useState } from "react"

export default function InputFieldUI({ handleRefresh }) {
  const [text, setText] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:5000/api/create",{
        text
      })
      setText('')
      handleRefresh()
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <div>
      <input type="text" placeholder="Enter text here" onChange={(e) => setText(e.target.value)} value={text}/>
      <button onClick={handleSubmit}>Post</button>
    </div>
  )
}
