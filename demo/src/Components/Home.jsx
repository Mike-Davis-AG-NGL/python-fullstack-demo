// import React from 'react'
import mike from '../assets/Mike.jpeg'
import { Description } from '../Utils/Description'

export const Home = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', height: '97dvh' }}>
        <div>
            <img src={mike} alt="Mike Davis" height="400px" width="300px"/>
        </div><br />
        <div>
            <Description/>
        </div>
    </div>
  )
}
