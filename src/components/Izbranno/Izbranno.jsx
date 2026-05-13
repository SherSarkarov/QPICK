import React from 'react'
import airpots from "../../assets/airpots.png"
import airpotscase from "../../assets/airpotscase.png"
import iphonesim from "../../assets/iphonesim.png"
import iphonesimk from "../../assets/iphonesk.png"
import iphonen from "../../assets/iphonen.png"
import star from "../../assets/star.svg"
import "./Izbranno.css"

export const Izbranno = () => {
  return (
    <section>
     <div className="container">
      <div className="izbranno__wrapper">
      <h1 className="izbronno__title">Избранное</h1>
      <div className="izbranno_top">
        <h2 className="izbranno_title2">Наушники</h2>
          <div className="izbranno__top-inner">
          <div className="izbranno__card">
            <img src={iphonen} alt="" className='izbranno__card-img' />
            <div className="card_mid">
              <p className="cardtxt">Apple BYZ S852I</p>
              <p className="cardprice">2927 ₸</p>
            </div>
            <div className="card__bottom">
              <img src={star} alt="" className='star'/>
              <p className="rating">4.7</p>
            </div>
          </div>
          <div className="izbranno__card">
            <img src={iphonesim} alt="" className='izbranno__card-img' />
            <div className="card_mid">
              <p className="cardtxt">Apple EarPods</p>
              <p className="cardprice">2327 ₸</p>
            </div>
            <div className="card__bottom">
              <img src={star} alt="" className='star'/>
              <p className="rating">4.5</p>
            </div>
          </div>
          <div className="izbranno__card">
            <img src={iphonesimk} alt="" className='izbranno__card-img' />
            <div className="card_mid">
              <p className="cardtxt">Apple EarPods</p>
              <p className="cardprice">2327 ₸</p>
            </div>
            <div className="card__bottom">
              <img src={star} alt="" className='star'/>
              <p className="rating">4.5</p>
            </div>
          </div>
          </div>
        <div className="izbranno_top">
          <h2 className="izbranno_title2">Беспроводные наушники</h2>
          <div className="izbranno__top-inner">
          <div className="izbranno__card">
            <img src={airpotscase} alt="" className='izbranno__card-img' />
            <div className="card_mid">
              <p className="cardtxt">Apple AirPods</p>
              <p className="cardprice">9527 ₸</p>
            </div>
            <div className="card__bottom">
              <img src={star} alt="" className='star'/>
              <p className="rating">4.7</p>
            </div>
          </div>
        <div className="izbranno__card">
          <img src={airpots} alt="" className='izbranno__card-img' />
          <div className="card_mid">
            <p className="cardtxt">GERLAX GH-04</p>
            <p className="cardprice">6527 KZT</p>
          </div>
          <div className="card__bottom">
            <img src={star} alt="" className='star'/>
            <p className="rating">4.7</p>
          </div>
        </div>
        </div>
        </div>
      </div>
      </div>
     </div>
    </section>
  )
}
