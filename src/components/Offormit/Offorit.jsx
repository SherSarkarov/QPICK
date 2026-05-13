import React from 'react'
import "./Offorit.css"
import map from "../../assets/omap.svg"
import map2 from "../../assets/map.svg"
import visa from "../../assets/visa.svg"
import puzle from '../../assets/puzle.svg'
export const Offorit = () => {
  return (
    <section className="offorit">
     <div className="container">
    <h2 className="offor__title">Оформление заказа</h2>
    <div className="offorit__wrapper">
     <div className="offorit__left">
      <div className="o__top">
      <h3 className="left__card-title">
       Доставка курьером
      </h3>
      <p className="card__price"> 499 ₸</p>
      </div>
      <img src={map} className='o-map' alt="" />
      <div className="o__card-bottom">
       <div className="ocard__mid">
        <img src={map2} alt="" className='omid__img' />
        <p className="omid__txt">Адрес доставки</p>
       </div>
       <select className='ocard__select'>
        <option>
         Город 
        </option>

       </select>
       <input type="text" className="ocard__select" placeholder='Улица / Район' />
       <div className="ocard__bottom">
        <input type="text" className="mesto" placeholder='Дом' />
        <input type="text" className="mesto" placeholder=' Подъезд  '/>
        <input type="text" className="mesto" placeholder=' Квартира ' />
       </div>
      </div>
     </div>
     <div className="offorit__right">
      <div className="right__card">
       <h3 className="right__card-title">
       Ваш заказ 
       </h3>
       <ul className="righttop__card">
        <li className="raght__txts"><span className="zakaz__number ">1х</span><span className="zakaz__name">Наушники Apple BYZ S852I</span><span className="zakaz__price">₸ 2 927</span></li>
        <li className="raght__txts"><span className="zakaz__number"></span><span className="zakaz__name">Доставка</span><span className="zakaz__price">₸ 2 927</span></li>
        <li className="raght__txts"><span className="zakaz__number"></span><span className="zakaz__name">К оплате</span><span className="zakaz__price">₸ 2 927</span></li>
       </ul>
      </div>
      <div className="right__card">
       <h3 className="right__card-title">
       Способ оплаты
       </h3>
       <ul className="righttop__card">
       <li className="raght__txts">
        <img src={visa} alt="" />
       <select className="zakaz__oplata">
        <option className="oplata__karta">
         Счет на kaspi.kz
        </option>
       </select>
       </li>
       <li className="raght__txts">
       <img src={puzle} alt="" />
       <button className="zakaz__promo">Есть промокод?</button>
       </li>
        </ul>
      </div>
      <div className="right__card">
       <h3 className="right__card-title">
        Номер получателя
       </h3>
       <input type="text" className='zakaz__tel' placeholder='+7 ___ ___ __ __'/>

      </div>
      
      <button href="#" className="final">Закончить оформление</button>
     </div>
    </div>
    </div>
    </section>
  )
}
