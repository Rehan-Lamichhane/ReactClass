import React from 'react';
import "./Card.css";

function Card(props) {
  const {imgSrc, imgName, imgPara} = props
  return (
    <>
      <div className='flex flex-col justify-center border-2  border-amber-600 rounded-xl px-2 py-1 w-76'>
        <img className="h-36 w-fit mx-4 rounded-2xl"src={imgSrc}></img>
          <h3 className='text-xl text-center'>{imgName}</h3>
          <p className='mx-4 text-blue-400'>{imgPara}</p>
      </div>
    </>
  );
}

export default Card;