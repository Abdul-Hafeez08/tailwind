import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Api from './Api';
import UserDetails from './UserDetails';

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Api /> },
    {
      path: "/user/:id",
      element: <UserDetails />
    }

  ]);
  return (
    <RouterProvider router={router} />
  )
}

export default App
