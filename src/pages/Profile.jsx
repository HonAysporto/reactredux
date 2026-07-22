import React from 'react'
import { useParams } from 'react-router-dom'

const Profile = () => {
    let params = useParams()
    const {username} = params
  return (
    <div>This is a profile page for {username} </div>
  )
}

export default Profile