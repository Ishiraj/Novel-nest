import BooksCard from "./BooksCard";
import "./Navbar.css";
import NoteContext from "../Context/noteContext";
import { useContext } from "react";

export default function Categreycard() {

 let state = useContext(NoteContext);

  return (
    <div className="categrey-card">

      <button className="categrey-btn" onClick={() => state.setSelectedBook("romance")}>
        Romance 
      </button>

      <button className="categrey-btn" onClick={() => state.setSelectedBook("self-help")}>
        self-help 
      </button>

      <button className="categrey-btn" onClick={() => state.setSelectedBook("fiction")}>
        Fiction 
      </button>

      <button className="categrey-btn" onClick={() => state.setSelectedBook("mystery")}>
        mystery 
      </button>

      {/*  Pass category */}
      {state.selectedbook && <BooksCard category={state.selectedbook} />}

    </div>
  );
}