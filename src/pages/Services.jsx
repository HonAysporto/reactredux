import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increaseCount, increaseCountBySomething } from '../redux/appSlice'


const Services = () => {
  const [num, setnum] = useState(0)
  let dispatch = useDispatch()
  const count = useSelector((state)=> (state.count))
  return (
    <>
    <div>This is the service page</div>
    <p>{count}</p>
    <button onClick={()=>dispatch(increaseCount())}>Increase Count</button>
    <button onClick={()=>dispatch(increaseCountBySomething(Number(num)))}>Increase count by num</button>
    <input type="number" onChange={(e)=>setnum(e.target.value)}/>
    </>
  )
}

export default Services