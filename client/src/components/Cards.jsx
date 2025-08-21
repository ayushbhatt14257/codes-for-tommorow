import React from "react";
import "./Cards.css";

const Card = ({ post, onRemove }) => {
  return (
    <div className="card">
      <button className="remove-btn" onClick={() => onRemove(post.id)}>✖</button>
      

      <h3>{post.title}</h3>
      <p>{post.body}</p>

      
      {/* Random image  */}
      <img 
        src={`https://picsum.photos/200/120?random=${post.id}`} 
        alt="random" 
        className="card-image"
      />

    </div>
  );
};

export default Card;
