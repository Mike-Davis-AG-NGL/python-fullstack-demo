// import React from 'react'

import axios from "axios"
import { useEffect, useState } from "react"

export default function ListContentUI({ refresh }) {
  const [data, setData] = useState([])

  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  const handleEdit = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/edit/${id}`, {
        text: editText
      })
      setData((prev) => prev.map((item) => item.id === id ? { ...item, text: editText } : item))
      setEditId(null)
      setEditText("")
    } catch (error) {
      console.error(error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/delete/${id}`)
      setData((prev) => prev.filter((item) => item.id !== id))
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/get")
        setData(response.data.data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchData()
  }, [refresh])
  return (
    <div>
      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid black", padding: "10px" }}>S.No.</th>
            <th style={{ border: "1px solid black", padding: "10px" }}>Data</th>
            <th colSpan="2" style={{ border: "1px solid black", padding: "10px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={d.id}>
              <td style={{ border: "1px solid black", padding: "10px" }}>{i + 1}</td>
              <td style={{ border: "1px solid black", padding: "10px" }}>{editId === d.id ? (
                <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} />
              ) : (d.text)}</td>
              <td style={{ border: "1px solid black", padding: "10px" }}>{editId === d.id ? (
                <button onClick={() => handleEdit(d.id)}>save</button>
              ) : (
                <button onClick={() => {
                  setEditId(d.id)
                  setEditText(d.text)
                }}>edit</button>
              )}</td>
              <td style={{ border: "1px solid black", padding: "10px" }}><button
                onClick={() => handleDelete(d.id)}>
                delete
              </button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
