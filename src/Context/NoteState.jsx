import NoteContext from "./noteContext";
import { useState, useEffect} from "react";
import axios from "axios";

export default function NoteState(props){

    // this is Card1 part
    const images = [
        
         "https://therockle.com/wp-content/uploads/2021/02/Inspirational-Quotes-from-Fantasy-Books-for-Everyday-Heroism.jpg",
        "https://i.redd.it/n132f20ququ51.jpg",
    ];

    
    let [index, setIndex] = useState(0);
    useEffect(() => {
                    let interval = setInterval(() => {
                        setIndex((prev) => (prev + 1) % images.length);
                    }, 4000);
            
                    return () => clearInterval(interval); // cleanup
                },);
        
    

                // this is home part
   
    let  [Qoute, setQoute] = useState("Novel Nest Is A Way Of Finding A Reason For Reading")

    function changeQoute(){
        setQoute("A reader lives a thousand lives before he dies")

    }

    // category part

    let [selectedbook, setSelectedBook] = useState("romance");

    // BUTTON CATEGORY PART

    let [selectedCategory, setSelectedCategory] = useState("candel")


    // data for button part

    let Buttondata = [
    { 
        id: 1,
        img:"https://i.pinimg.com/736x/0a/49/e6/0a49e6f1c62bd55e3bee997ea37fbb35.jpg",
        name: "Candle",
        category: "candel",
        
    },
    { 
        id: 2,
        img:"https://i.pinimg.com/736x/da/84/c6/da84c63e02f871415796819fdb82c97f.jpg",
        name: "Candle",
        category: "candel"
    },
    
    { 
        id: 3,
        img:"https://i.pinimg.com/1200x/e0/58/40/e05840647893f2558f32eb85a1494790.jpg",
        name: "Candle",
        category: "candel"
    },
    {
        id: 4, 
        img:"https://i.pinimg.com/736x/af/27/11/af27115418f7f40891c49d564cd8b3ec.jpg",
        name: "Candle",
        category: "candel",
        
    },
    {
        id: 5,
        img: "https://i.pinimg.com/1200x/a3/3e/46/a33e46c6e6bb0129ef29670cf7dc97ec.jpg",
        name: "Bookmark",
        category: "bookmark"
    },
    
    {
        id: 6,
        img: "https://i.pinimg.com/1200x/44/e9/39/44e939a8d77ef81dd573c85d90c8518a.jpg",
        name: "Bookmark",
        category: "bookmark"
    },
    
    {
        id: 7,
        img: "https://i.pinimg.com/736x/a3/31/2e/a3312ec6e42aa0039c7019efcb4bd7d2.jpg",
        name: "Bookmark",
        category: "bookmark"
    },
    
    {
        id: 8,
        img: "https://i.pinimg.com/736x/99/3f/bb/993fbbf2e1dd3c35646181d52f43678e.jpg",
        name: "Bookmark",
        category: "bookmark"
    },
    {
        id: 9,
        img: "https://i.pinimg.com/1200x/55/e4/83/55e483e26a4d63b9b561b8ccf7d3dd81.jpg",
        name: "Notebook",
        category: "notebook"
    },
{
        id: 10,
        img: "https://i.pinimg.com/1200x/1f/1a/e2/1f1ae2ccecd341a25f31a03c17db09be.jpg",
        name: "Notebook",
        category: "notebook"
    },
{
        id: 11,
        img: "https://i.pinimg.com/736x/6e/36/4e/6e364efb86aeeb63090d20fdb59fa3de.jpg",
        name: "Notebook",
        category: "notebook"
    },
{
        id: 12,
        img: "https://tint.creativemarket.com/hdfZVvqaUC11Tl8zkps0g08IQyh7gMSShqu7uE3pbqQ/width:1200/height:800/gravity:nowe/rt:fill-down/el:1/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzUwNDIvNTA0MjEvNTA0MjE4NTEvMDEtby5qcGc?1711613507",
        name: "Notebook",
        category: "notebook"
    },

]
       
   //cart functionality part

   // ✅ fetch cart from backend on load
  let [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/cart")
      .then((res) => setCartItems(res.data))
      .catch((err) => console.log("Error:", err));
  }, []);

  function addToCart(item) {
    setCartItems([...cartItems, item]);
  }
    // this is context api part

 return(
    <>
    <NoteContext.Provider value={{ Qoute, setQoute, changeQoute,images,index, setIndex , selectedbook, setSelectedBook, Buttondata, selectedCategory, setSelectedCategory, cartItems, addToCart }}>
    {props.children}
    </NoteContext.Provider>
    </>
 )
 
}