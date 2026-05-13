import React from 'react'
import pro from "../../../assets/iphone13max.png"
import "./Glavni.css"

export const Glavni = () => {
  return (
    <section>
     <div className="container">
     <div className="reklama">
      <p className="reklamatxt">Аксессуары для 
       Iphone 13 Pro Max</p>
      <img src={pro} alt="" className='pro' />
     </div>
     </div>
    </section>
  )
}
