import "./Button.css"
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import Cartbutton from "./Cartbutton";

export default function Button() {

  let { Buttondata } = useContext(NoteContext);
  let state = useContext(NoteContext);
  let navigate = useNavigate();

  let filteredBooks = Buttondata.filter(
    (item) => item.category === state.selectedCategory
  );

  return (
    <div className="merch-section">

      {/* ===== Category Buttons ===== */}
      <div className="merch-btn-row">
        <button
          className={`btn3 ${state.selectedCategory === "candel" ? "btn3-active" : ""}`}
          onClick={() => state.setSelectedCategory("candel")}
        >
          Candles
        </button>
        <button
          className={`btn3 ${state.selectedCategory === "bookmark" ? "btn3-active" : ""}`}
          onClick={() => state.setSelectedCategory("bookmark")}
        >
          Bookmarks
        </button>
        <button
          className={`btn3 ${state.selectedCategory === "notebook" ? "btn3-active" : ""}`}
          onClick={() => state.setSelectedCategory("notebook")}
        >
          Notebooks
        </button>
      </div>

      {/* ===== Cards Grid ===== */}
      {filteredBooks.length > 0 && (
        <div className="candel-grid">
          {filteredBooks.map((item) => (
            <div
              key={item.id}
              className="candel-card"
              onClick={() => navigate(`/buttondetails/${item.id}`)}
            >
              <div className="candel-img-wrap">
                <img src={item.img} alt={item.name} className="candel-img" />
              </div>
              <h3 className="candel-name">{item.name}</h3>
              <div onClick={(e) => e.stopPropagation()}>
                <Cartbutton item={item} />
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}