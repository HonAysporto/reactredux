import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addToFriends } from '../redux/appSlice'


const Home = () => {
  let dispatch = useDispatch()
  const friends = useSelector((state)=>(state.friends))
  const count = useSelector((state)=> (state.count))
  const [namee, setnamee] = useState('')
  return (
    <>
    <div>This is my Home</div>
    <p>{count}</p>
    <input type="text" onChange={(e)=>setnamee(e.target.value)}/>
    <button onClick={()=>dispatch(addToFriends(namee))}>Add to friends</button>
    {
      friends.map((friend, index)=>(
        <h1 key={index}>{friend}</h1>
      ))
    }

    
    </>
    
      
  )
}

export default Home