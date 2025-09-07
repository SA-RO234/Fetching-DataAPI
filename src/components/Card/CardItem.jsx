import React from 'react'
import { Link } from 'react-router-dom'

const CardItem = ({img , fullname , position , id }) => {
  return (
    <div className="card text-white rounded-4xl overflow-hidden bg-base-100 h-[400px] w-[300px] shadow-sm">
       <img className='h-full object-cover' src={img} alt="Shoes" />
       <div className="card-body rounded-tr-4xl w-[90%] bottom-0 bg-[rgba(0,0,0,0.55)] left-0 top-[50%] absolute">
         <h2 className="card-title text-3xl font-bold">{fullname}</h2>
         <p className='text-xl font-bold'>{position}</p>
         <div className="card-actions justify-end">
             <Link to={`/detail/${id}`} className="btn w-full btn-primary">Detail</Link>
        </div>
  </div>
</div>
  )
}

export default CardItem