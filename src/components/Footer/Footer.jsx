import React from 'react'
import logo from '../../assets/QPICK.svg'
import world from "../../assets/RU.svg"
import "./Footer.css"
import vk from "../../assets/VK.svg"
import ins from "../../assets/Instagram.svg"
import tg from "../../assets/Telegram.svg"
import whats from "../../assets/Whatsapp.svg"
import { Link } from 'react-router-dom'


export const Footer = () => {
  return (
    <div className='container'>
     <footer>
      <div className="footer_wrapper">
       <Link to="/">
       <img src={logo} alt="" className='footer__logo' />
       </Link>
       <div className="footer__left">
         <Link to="/izbrannoe" className="footer__left-link">Избранное</Link>
         <Link to="/korzina" className="footer__left-link">Корзина</Link>
         <Link to="/kontakt" className="footer__left-link">Контакты</Link>
       </div>
       <div className="footer__mid">
        <Link to="/uslovia" className="footer__mid-link">Условия сервиса</Link>
        <div className="footer__languages">
          <img src={world} alt="" className='world'/>
          <button className="languages">Каз</button>
          <button className="languages">Рус</button>
          <button className="languages">Eng</button>
        </div>
       </div>
       <div className="footer__last">
        <a href="#" className="footer__links">
         <img src={vk} alt="" className="link__img" />
        </a>
        <a href="https://www.instagram.com/sarkarcv/" className="footer__links">
         <img src={ins} alt="" className="link__img" />
        </a>
        <a href="https://t.me/@sarkarcv" className="footer__links">
         <img src={tg} alt="" className="link__img" />
        </a>
        <a href="#" className="footer__links">
         <img src={whats} alt="" className="link__img" />
        </a>
       </div>
      </div>
     </footer>
    </div>
  )
}
