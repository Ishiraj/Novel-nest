import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import "./Card1.css";

export default function Card1() {

  let state = useContext(NoteContext);

  return (
    <div className="card1-wrapper">

      {/* image with fade transition */}
      <div className="card1-img-wrap">
        <img
          key={state.index}
          src={state.images[state.index]}
          alt="book banner"
          className="card1-img"
        />

        
        <div className="card1-overlay">
          <p className="card1-overlay-label">Featured</p>
          <h2 className="card1-overlay-text"> "Books are a uniquely portable magic."</h2>
        </div>

      
        <div className="card1-dots">
          {state.images.map((_, i) => (
            <span
              key={i}
              className={`card1-dot ${i === state.index ? "card1-dot-active" : ""}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}