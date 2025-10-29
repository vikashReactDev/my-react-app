import React from 'react'
import { data } from './data'

const Productlist = () => {
  return (
    <>
    <div className='p-8'>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 '>

       {data.map((item) => (
        <div className="card bg-base-100 w-96 shadow-sm">
  <figure className='w-full h-60 overflow-hidden'>
    <img
      src= {item.image}
      alt={item.title} 
        className='w-full h-full object-fit-cover'
      />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{item.title}</h2>
    <p>{item.description}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>

       )) }

    </div>
    </div>
    </>
    
  )
}

export default Productlist
