import React, { useState, useEffect } from 'react'

const Effects = () => {
    const [namee, setnamee] = useState('Awosika')
    const [number, setnumber] = useState(0)

    useEffect(()=>{
        console.log('I ran o');
        
    }, [namee])
  return (
    <div>
        <button onClick={()=>setnamee('Ayomide')}>{namee}</button> <br />
        <button onClick={()=>setnumber(number+1)}><h1>{number}</h1></button>
    </div>
  )
}

export default Effects