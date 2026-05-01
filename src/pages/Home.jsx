import Card1 from "../components/Card1";
import { useContext, useState } from "react";
import NoteContext from "../Context/noteContext";
import "./Home.css";
import Categreycard from "../components/Categreycard";
import { useNavigate } from "react-router-dom";
import Reel from "../components/Reel";
import Button from "../components/Button";

export default function Home() {

  let [showReel, setShowReel] = useState(false);
  let navigate = useNavigate();
  let state = useContext(NoteContext);

  return (
    <div className="home">

      {/* ===== HERO SECTION ===== */}
      <div className="home-hero">
        <p className="home-hero-label">Welcome to Novel Nest</p>
        <h1 className="home-title">{state.Qoute}</h1>
        <button className="btn" onClick={() => state.changeQoute()}>
          Change Quote
        </button>
      </div>

      {/* ===== BANNER IMAGE ===== */}
      <Card1 />

      {/* ===== BOOKS SECTION ===== */}
      <div className="home-section">
        <p className="home-section-label">Our Collection</p>
        <h2 className="home-section-title">Find Your Next Read</h2>
        <Categreycard />
        <div className="home-btn-row">
          <button className="btn1" onClick={() => navigate("/viewall")}>
            View All Books
          </button>
          <button className="btn2" onClick={() => setShowReel(!showReel)}>
            {showReel ? "Hide Reels" : "Watch Reels"}
          </button>
        </div>
        {showReel && <Reel />}
      </div>

      {/* ===== MERCH SECTION ===== */}
      <div className="home-merch-section">
        <p className="home-section-label">Not just books</p>
        <h2 className="home-merch-title">We have Something More!</h2>
        <Button />
        <div className="home-btn-row">
          <button className="btn1" onClick={() => navigate("/viewall1")}>
            View All Merch
          </button>
        </div>
      </div>

    </div>
  );
}