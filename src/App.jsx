import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './comonents/Navbar'
import Footer from './comonents/Footer'
import { AuthProvider } from './context/AuthContext.jsx'
const App = () => {
  return (
    <>
      <AuthProvider>
      <Navbar />
      <main className='min-h-screen max-w-screen-2xl mx-auto px-4 py-6 font-primary'><Outlet /></main>
      <Footer />
      </AuthProvider>
    </>
  )
}
export default App