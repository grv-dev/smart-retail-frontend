import { useEffect, useState } from "react";
import API from "../services/api";

function ProductList() {
 const [products, setProducts] = useState([]);

 useEffect(() => {
   API.get("/products")
     .then((res) => setProducts(res.data))
     .catch((err) => console.error(err));
 }, []);

 return (
   <div>
     <h2>SmartRetail Products</h2>
     {products.map((p) => (
       <div key={p._id}>
         <h3>{p.name}</h3>
         <p>₹{p.price}</p>
         <hr />
       </div>
     ))}
   </div>
 );
}

export default ProductList;
