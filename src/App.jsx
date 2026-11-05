import { useState } from 'react'
import Header from './component/Header'
import Footer from './component/Footer'
import Body from './component/Body'
import './App.css'
function App() {
  return (
    <div className='App'>
      <Header />
      <Body />
      <hr />
      <Footer />
    </div>
  )
}

export default App
