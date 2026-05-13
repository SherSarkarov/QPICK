import React from 'react'
import Qloqchin from "../../../assets/quloqchin.png"
import airpots from "../../../assets/airpots.png"
import airpotspro from "../../../assets/airpotscase.png"
import star from '../../../assets/star.svg'
import "./Quloqchin.css"

export const Quloqchin = () => {

  return (
    <>
    <section>
     <div className="container">
      <h2 className="quloqchin__title">
       Беспроводные наушники
      </h2>
      <ul className="quloqchin__list">
       <li className="quloqchin__card">
        <img src={airpots}  className='card__img' alt="" />
       <div className="quloqchin__bottom">
        <div className="quloqchin__card__bot">
         <p className="quloqchin__nomi">Apple AirPods</p>
         <p className="quloqchin__price">9527 ₸</p>
        </div>
        <div className="quloqchin_card__bottom">
         <img src={star} className='star' alt="" />
         <p className="quloqchin_rate">4.7</p>
        </div>
       </div>
       </li>
       <li className="quloqchin__card">
        <img src={airpotspro} className='card__img'  alt="" />
       <div className="quloqchin__bottom">
        <div className="quloqchin__card__bot">
         <p className="quloqchin__nomi">GERLAX GH-04</p>
         <p className="quloqchin__price">6527 KZT</p>
        </div>
        <div className="quloqchin_card__bottom">
         <img src={star} className='star' alt="" />
         <p className="quloqchin_rate">4.7</p>
        </div>
       </div>
       </li>
       <li className="quloqchin__card">
        <img src={Qloqchin} className='card__img'  alt="" />
       <div className="quloqchin__bottom">
        <div className="quloqchin__card__bot">
         <p className="quloqchin__nomi">BOROFONE BO4</p>
         <p className="quloqchin__price">7527 KZT</p>
        </div>
        <div className="quloqchin_card__bottom">
         <img src={star} className='star' alt="" />
         <p className="quloqchin_rate">4.7</p>
        </div>
       </div>
       </li>
      </ul>
     </div>
    </section>
    </>
  )
}
