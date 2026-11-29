import React, { useState,useEffect } from 'react';
import './LikeButton.css';
function LikeButton() {
  let [likes, setLikes] = useState(0);
  let [dislikes, setDislikes] = useState(0);
  useEffect(() => {
    document.title=(`Likes: ${likes} Dislikes: ${dislikes}`);
}, [likes,dislikes]);

  return (
    <>
        <div className="like-container">
            <button className="like-btn" onClick={() => setLikes(likes + 1)}>
                Like
            </button>

            <button className="dislike-btn" onClick={() => setDislikes(dislikes + 1)}>
                Dislike
            </button>
            <p className="like-count">Likes: {likes}</p>
            <p className="dislike-count">Dislikes: {dislikes}</p>
        </div>
    </>
  );
}

export default LikeButton;