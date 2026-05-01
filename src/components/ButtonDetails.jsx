import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import { useParams, useNavigate } from "react-router-dom";
import "./ButtonDetails.css";

export default function ButtonDetails() {

  let { Buttondata } = useContext(NoteContext);
  let { id } = useParams();
  let navigate = useNavigate();

  let item = Buttondata.find((item) => item.id === Number(id));

  if (!item) return <h2 style={{ padding: "40px" }}>Item not found!</h2>;

  return (
    <div className="btndetails-page">

      {/* back button */}
      <button className="btndetails-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="btndetails-layout">

        {/* LEFT — image */}
        <div className="btndetails-img-wrap">
          <img src={item.img} alt={item.name} />
        </div>

        {/* RIGHT — info */}
        <div className="btndetails-info">
          <span className="btndetails-badge">{item.category}</span>
          <h1 className="btndetails-title">{item.name}</h1>
          <p className="btndetails-desc">
            {item.description || "A beautiful handcrafted item, perfect for every book lover."}
          </p>

          <div className="btndetails-footer">
            {item.price && (
              <span className="btndetails-price">₹{item.price}</span>
            )}
            <button className="btndetails-cart-btn">
              🛒 Add to Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}