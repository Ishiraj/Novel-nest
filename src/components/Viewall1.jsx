import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import "./Viewall1.css";

export default function Viewall1() {

  let state = useContext(NoteContext);
  let navigate = useNavigate();
  let { Buttondata } = useContext(NoteContext);

  let filteredItems = Buttondata.filter(
    (item) => item.category === state.selectedCategory
  );

  return (
    <div className="viewall1-page">
        <button className="back-btn" onClick={() => navigate(-1)}>back</button>
      {/* header */}
      <div className="viewall1-header">
        <p className="viewall1-label">Browsing</p>
        <h2 className="viewall1-title">{state.selectedCategory}</h2>
        <p className="viewall1-count">{filteredItems.length} items found</p>
      </div>

      {/* category buttons */}
      <div className="viewall1-btn-row">
        
        <button
          className={`viewall1-cat-btn ${state.selectedCategory === "candel" ? "viewall1-cat-active" : ""}`}
          onClick={() => state.setSelectedCategory("candel")}
        >
          Candles
        </button>
        <button
          className={`viewall1-cat-btn ${state.selectedCategory === "bookmark" ? "viewall1-cat-active" : ""}`}
          onClick={() => state.setSelectedCategory("bookmark")}
        >
          Bookmarks
        </button>
        <button
          className={`viewall1-cat-btn ${state.selectedCategory === "notebook" ? "viewall1-cat-active" : ""}`}
          onClick={() => state.setSelectedCategory("notebook")}
        >
          Notebooks
        </button>
      </div>

      {/* items grid */}
      <div className="viewall1-grid">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="viewall1-card"
            onClick={() => navigate(`/buttondetails/${item.id}`)}
          >
            <div className="viewall1-img-wrap">
              <img src={item.img} alt={item.name} />
              <span className="viewall1-badge">{item.category}</span>
            </div>
            <h4 className="viewall1-name">{item.name}</h4>
            <p className="viewall1-desc">{item.description}</p>
            <button
              className="viewall1-detail-btn"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/buttondetails/${item.id}`);
              }}
            >
              View Details →
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}