import React, { useState } from 'react'

function LikeButton(onClick) {
    const [like, setLike] = useState(0)
  return (
    <>
        <p>{like}</p>
        <button onClick={onClick}>Like Button</button>
    </>
  )
}

export default LikeButton