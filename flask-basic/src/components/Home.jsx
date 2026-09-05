// import React from 'react'

import axios from "axios"
import { useEffect, useState } from "react"

export const Home = () => {
    const [data, setData] = useState({})

    useEffect(() => {

        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:5000/user")

                setData(response.data)
            } catch (error) {
                console.error(error)
            }
        }

        fetchData()
    }, []) 
    return (
        <div style={{textAlign: 'center'}}>
            <div>{data.name}</div>
            <div>{data.email}</div>
        </div>
    )
}
