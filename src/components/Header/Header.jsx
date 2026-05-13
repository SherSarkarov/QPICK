import React from 'react'
import logo from "../../assets/logo.svg"
import like from "../../assets/like.svg"
import karzinak from "../../assets/karzinak.svg"
import phone from "../../assets/phone.svg"
import "./Header.css"
import { Link } from 'react-router-dom'

export const Header = () => {
  return (
    <header>
     <div className="container">
     <div className="header__wrapper">
      <div className="header__left">
        <Link to="/">
          <img src={logo} alt="logo" className='header__logo' />
        </Link>
     <img src={phone} alt="" className='select__before' />
     <select className='header__select'>
      <option>
       Выбрать модель телефона
      </option>
     </select>
     </div>
     <div className="header__right">
      <img src={like} alt="" className="header__right__img" />
      <img src={karzinak} alt="" className="header__right2__img" />
     </div>
     </div>
     </div>
    </header>
  )
}
