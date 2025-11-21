import React from 'react'

const Cards = ({ color }) => {
  return (
    <div>
      <div style={{backgroundColor: color}} className='w-[10vw] h-[10vw] bg-black'></div>
    </div>
  )
}

export default Cards
