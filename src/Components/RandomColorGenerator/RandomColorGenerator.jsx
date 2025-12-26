import React, { useState } from 'react'
import './RandomColorGenerator.css'

const RandomColorGenerator = () => {
    const[typeOfColor,setTypeOfColor] = useState('hex');
    const[color,setColor] = useState("#000000");

    const RandomColorUtility =(length)=>{
        return Math.floor(Math.random()*length)
    }

   const handleCreateRandomHexColor =()=>{
    const hex = [1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"];
    let hexColor = "#"

    for(let i = 0;i<6;i++){
        hexColor += hex[RandomColorUtility(hex.length)]
    }
    // console.log(hexColor)
    setColor(hexColor)
   }
   const handleCreateRandomRGBColor =()=>{
    const r = RandomColorUtility(256)
    const g = RandomColorUtility(256)
    const b = RandomColorUtility(256)

    setColor(`rgb(${r},${g},${b})`)
   }


  return (
    
    <div style={{
        width:'100vw',
        height:'100vh',
        background:color,
        cursor:'pointer',
        
    }}>
        <button className='b1' onClick={()=>setTypeOfColor('hex')}>Generate HEX Color</button>
        <button className='b2' onClick={()=>setTypeOfColor('rgb')}>Generate RGB Color</button>
        <button className='b3' onClick={typeOfColor === 'hex'? handleCreateRandomHexColor :handleCreateRandomRGBColor}>Generate Random Color</button>

        <div style={{
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            gap:"20px",
            color:"white",
            fontSize:"50px",
            flexDirection:"column"
        }}>
        <h3>{typeOfColor}</h3>
        <h2>{color}</h2>
        </div>
    </div>
    
  )
}

export default RandomColorGenerator