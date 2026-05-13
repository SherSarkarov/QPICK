import React from 'react'
import "./Vibor.css"
import sim from "../../assets/iphonesim.png"
import del from "../../assets/delete.svg"
import plus from "../../assets/plus.svg"
import minus from "../../assets/minus.svg"
import map from "../../assets/map2.svg"
import truck from "../../assets/truck.svg"
import { Link } from 'react-router-dom'

export const Vibor = () => {
  return (
    <>
    <section className='vibor'>
     <div className="container">
       <h2 className="vibor__title">Корзина</h2>
      <div className="vibor__wrapper">
       <div className="vibor__left">
        <div className="vibor__card">
           <div className="vcard__top">
            <div className="vcard__inner">
             <img src={sim} alt="" />
             <div className="vcard__txts">
              <p className="vcard__txt">Apple BYZ S852I</p>
              <p className="vcard__price">2 927 ₸</p>
             </div>
            </div>
              <button className="del"><img src={del} alt="" className="del__img" /></button>
           </div>
           <div className="vcard__bottom">
           <div className="bottom__inner">
            <img src={minus} alt="" className="plus__minus" />
            <p className="son">1</p>
            <img src={plus} alt="" className="plus__minus" />
           </div>
           <p className="price"> 2 927 ₸</p>
           </div>
        </div>
        <div className="vibor__card">
         <h3 className="vcard__title">Доставка</h3>
         <img src={map} alt="" className='mapimg' />
         <div className="vcard__bottom">
          <div className="select">
           <img src={truck} className='truck' alt="" />
          <select className='dastav'>
           <option>Доставка курьером</option>
          </select>
          </div>
          <p className="price"> 499 ₸</p>
         </div>
        </div>
       </div>
       <div className="vibor__right">
        <div className="right__wrapper">
        <p className="right__txt">ИТОГО</p>
        <p className="price">₸ 2 927</p>
        </div>
        <div className="vlink">
        <Link className='zakaz' to = "/zakaz">Перейти к оформлению</Link>
        </div>
       </div>
      </div>
     </div>
    </section>
    </>
  )
}
