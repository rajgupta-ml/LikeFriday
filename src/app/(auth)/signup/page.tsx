"use client"

import axios from 'axios'
import React from 'react'

const page = () => {

    const handleClick = async () => {
        const response = await axios.get("/api/auth");
        console.log(response);
    } 

  return (
    <div>
        <button onClick={handleClick} className='border-2'>click here</button>
    </div>
  )
}

export default page