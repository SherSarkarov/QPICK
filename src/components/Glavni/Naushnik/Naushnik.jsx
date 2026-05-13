import React from 'react'

import airpots from "../../../assets/airpots.png"
import airpotscase from "../../../assets/airpotscase.png"
import iphonesim from "../../../assets/iphonesim.png"
import iphonesimk from "../../../assets/iphonesk.png"
import iphonen from "../../../assets/iphonen.png"
import star from "../../../assets/star.svg"
import "./Naushnik.css"
export const Naushnik = () => {
  return (
    <section className='naushnik'>
     <div className="container">
           <h2 className="naushni__title">Наушники</h2>
           <div className="naushni__wrapper">
                   <div className="naushni__card">
                     <img src={iphonen} alt="" className='naushni__card-img' />
                     <div className="card__midd">
                       <p className="cardtxt">Apple BYZ S852I</p>
                       <p className="cardprice">2927 ₸</p>
                     </div>
                     <div className="card__bottomm">
                       <img src={star} alt="" className='star'/>
                       <p className="rating">4.7</p>
                     </div>
                   </div>
                   <div className="naushni__card">
                     <img src={iphonesim} alt="" className='naushni__card-img' />
                     <div className="card__midd">
                       <p className="cardtxt">Apple EarPods</p>
                       <p className="cardprice">2327 ₸</p>
                     </div>
                     <div className="card__bottomm">
                       <img src={star} alt="" className='star'/>
                       <p className="rating">4.5</p>
                     </div>
                   </div>
                   <div className="naushni__card">
                     <img src={iphonesimk} alt="" className='naushni__card-img naushni__img3' />
                     <div className="card__midd">
                       <p className="cardtxt">Apple EarPods</p>
                       <p className="cardprice">2327 ₸</p>
                     </div>
                     <div className="card__bottomm">
                       <img src={star} alt="" className='star'/>
                       <p className="rating">4.5</p>
                     </div>
                   </div>
                   </div> 
                   
           <div className="naushni__wrapper">
                   <div className="naushni__card">
                     <img src={iphonen} alt="" className='naushni__card-img' />
                     <div className="card__midd">
                       <p className="cardtxt">Apple BYZ S852I</p>
                       <p className="cardprice">2927 ₸</p>
                     </div>
                     <div className="card__bottomm">
                       <img src={star} alt="" className='star'/>
                       <p className="rating">4.7</p>
                     </div>
                   </div>
                   <div className="naushni__card">
                     <img src={iphonesim} alt="" className='naushni__card-img' />
                     <div className="card__midd">
                       <p className="cardtxt">Apple EarPods</p>
                       <p className="cardprice">2327 ₸</p>
                     </div>
                     <div className="card__bottomm">
                       <img src={star} alt="" className='star'/>
                       <p className="rating">4.5</p>
                     </div>
                   </div>
                   <div className="naushni__card">
                     <img src={iphonesimk} alt="" className='naushni__card-img naushni__img3' />
                     <div className="card__midd">
                       <p className="cardtxt">Apple EarPods</p>
                       <p className="cardprice">2327 ₸</p>
                     </div>
                     <div className="card__bottomm">
                       <img src={star} alt="" className='star'/>
                       <p className="rating">4.5</p>
                     </div>
                   </div>
                   </div>
     </div>
    </section>
  )
}
