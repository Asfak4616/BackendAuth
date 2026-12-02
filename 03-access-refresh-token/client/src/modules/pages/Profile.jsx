import React from 'react'
import { useAuthContext } from '../auth/context/useAuthContext'

const Profile = () => {

  const authContext= useAuthContext()

  return (
    <main>
      <h1>Profile</h1>
      <p>Name: {authContext.user?.name}</p>
      <p>Email: {authContext.user?.email}</p>
    </main>
  )
}

export default Profile
