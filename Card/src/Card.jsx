import React from "react";
import "./Card.css";

function Card() {
  return (
    <div className="card">
      {/* Profile Image */}
      <img
        src="https://randomuser.me/api/portraits/women/44.jpg"
        alt="Lindsey James"
        className="profile-img"
      />

      {/* Name and username */}
      <h2 className="name">Lindsey James</h2>
      <p className="username">@lindsey_jam3s</p>

      {/* Bio */}
      <p className="bio">
        Actress, musician, songwriter and artist. PM for work inquires or{" "}
        <span className="tag">#tag</span> me in your posts
      </p>

      {/* Interests */}
      <div className="tags">
        <span>#ART</span>
        <span>#PHOTOGRAPHY</span>
        <span>#MUSIC</span>
      </div>

      {/* Buttons */}
      <div className="buttons">
        <button className="message">Message</button>
        <button className="follow">Follow</button>
      </div>
    </div>
  );
}

export default Card;
