import React from 'react'
import pro from "../../../assets/ip11.png"
import ippro from "../../../assets/ip11ch.png"
import iphpro from "../../../assets/ip11qora.png"
import "./Chehol.css"
export const Chehol = () => {
  return (

    <section className='chehol'>
     <div className="container">
     <h2 className="chexol__title">Чехлы</h2>
     <ul className="chexol__list">
      <li className="chexol__item">
       <img src={pro} alt="chexol" className="chexol__img" />
       <p className="chexol__txt">Стеклянные</p>
      </li>
      <li className="chexol__item">
       <img src={ippro} alt="chexol" className="chexol__img" />
       <p className="chexol__txt">Силиконовые</p>
      </li>
      <li className="chexol__item">
       <img src={iphpro} alt="chexol" className="chexol__img" />
       <p className="chexol__txt">Кожаные</p>
      </li>
     </ul>
     </div>
    </section>
  )
}
