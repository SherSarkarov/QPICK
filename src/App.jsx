import React from 'react'
import { Header } from './components/Header/Header'
import { Hero } from './components/hero/Hero'
import { Footer } from './components/Footer/Footer'
import { Izbranno } from './components/Izbranno/Izbranno'
import { Route, Routes } from 'react-router-dom'    
import { Contact } from './components/Contact/Contact'
import { Uslovia } from './components/Uslovia/Uslovia'
import { First } from './pages/home/First'
import { Vibor } from './components/Vibor/Vibor'
import { Offorit } from './components/Offormit/Offorit'

export const App = () => {
  return (
    <>
    
    <Header/>
    <Routes>
      <Route path='/' element={<First/>} />
      <Route path="/korzina" element={<Hero/>}/>
      <Route path="/izbrannoe" element={<Izbranno/>}/>
      <Route path="/kontakt" element={<Contact/>} />
      <Route path="/uslovia" element={<Uslovia/>} />
      <Route path="/vibor" element={<Vibor/>} />
      <Route path='/zakaz' element={<Offorit/>} />
    </Routes>
    
    <Footer/>
    </>
  )
}
