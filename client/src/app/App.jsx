import React from 'react'
import Home from '../features/Home/pages/Home'
import { RouterProvider } from 'react-router'
import { router } from './routes/app.route'

const App = () => {
  return (
    <div className='bg-black text-white'>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
