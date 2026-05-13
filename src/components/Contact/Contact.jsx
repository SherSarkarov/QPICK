import React from 'react'
import map from "../../assets/map.svg"
import whatsup from "../../assets/Whatsappk.svg"
import vk from "../../assets/VKk.svg"
import insta from "../../assets/Instagramk.svg"
import telegram from "../../assets/Telegramk.svg"
import tel from "../../assets/tel.svg"
import "./Contact.css"
export const Contact = () => {
  return (
    <section>
     <div className="container">
     <div className="kontakt__wrapper">
      <div className="kontakt__top">
      <div className="kontakt__left">
       <h1 className='kontakt__title'>Наш офис</h1>
       <iframe className='map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.838772875326!2d76.82366671208395!3d43.23383987100468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x388369df593cd779%3A0x82d712b75841baa3!2z0LzQuNC60YDQvtGA0LDQudC-0L0g0JDQutGB0LDQuS0z0JAgNjIsINCQ0LvQvNCw0YLRiywg0JrQsNC30LDRhdGB0YLQsNC9!5e0!3m2!1sru!2s!4v1778145049035!5m2!1sru!2s" width="722" height="424" ></iframe>
       <div className="kontakt__bottom">
        <img src={map} className='map__title' alt="" />
        <div className="kontakt__bottom-inner">
         <p className="kontakttxt">Аксай-3а, 62ф, Алматы, Казахстан</p>
         <p className="kontakttxt2">3 этаж 35 кабинет</p>
        </div>
       </div>
      </div>
      <div className="kontakt__right">
       <img src={whatsup} alt="" className="cites" />
       <img src={vk} alt="" className="cites" />
       <img src={insta} alt="" className="cites" />
       <img src={telegram} alt="" className="cites" />
      </div>
      </div>
      <div className="kontakt__bottom">
       <a href="tel:+7 777 777 77 77" className="kontakt__tel"><img src={tel} alt="" />+7 777 777 77 77</a>
      </div>
     </div>
     </div>
    </section>
  )
}
