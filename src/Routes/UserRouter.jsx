import React from 'react'
import { Route, Routes } from 'react-router-dom'
import FormPage from '../Pages/FormPage'

function UserRouter() {
  return (
    <Routes>
        <Route path='/' element={<FormPage/>}/>
    </Routes>
  )
}

export default UserRouter