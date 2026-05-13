import React from 'react'
import heroimg from "../../assets/karzina.svg"
import './Hero.css'
import { Link } from 'react-router-dom'

export const Hero = () => {
  return (
    <section>
     <div className="container">
    <div className="hero">
     <img src={heroimg} alt="" className='hero__img'/>
     <h1>Корзина пуста</h1>
     <p className='hero__txt'>Но это никогда не поздно исправить :</p>
     <Link to="/vibor" className='hero__link'>В каталог товаров</Link>
    </div>
    </div>
    </section>
  )
}
