import rtx4080Img from "./assets/rtx4080.webp";
import rtx4090Img from "./assets/rtx4090.webp";
import rtx5080Img from "./assets/rtx5080.png";
import rtx5090Img from "./assets/rtx5090.png";
import rx9060xtImg from "./assets/Rx9060xt.webp";
import rx9070xtImg from "./assets/rx9070.png";

import ProductCard from "./components/ProductCard";

const products = [
{
  id: 1,
  image: rtx4080Img,
  name:  "MSI GAMING TRIO X GEFORCE RTX 4080",
  price: "$1199",
  description: "High-performance GPU for gaming and rendering."
  
},

{
  id: 2,
  image: rtx4090Img,
  name:  "ASUS ROG STRIX GAMING GEFORCE RTX 4090",
  price: "$1599",
  description: "Extreme graphics power for professionals and enthusiasts."
  
},

{
  id: 3,
  image: rtx5080Img,
  name:  "ASUS PRIME GEFORCE RTX 5080",
  price: "$1399",
  description: "Next-gen GPU with excellent performance per watt."
  
},

{
  id: 4,
  image: rtx5090Img,
  name:  "MSI GAMING TRIO GEFORCE RTX 5090",
  price: "$1799",
  description: "The absolute top-tier in the 50-series lineup."
  
},

{
  id: 5,
  image: rx9060xtImg,
  name:  " GEFORCE RTX 4080",
  price: "$899",
  description: "AMD’s high-value performance GPU."
  
},

{
  id: 6,
  image: rx9070xtImg,
  name:  " GEFORCE RTX 4080",
  price: "$999",
  description: "A powerful AMD card for high refresh rate gaming."
  
}
  

]

function App(){
  return(
    <div className="product-list">
      {products.map((product) =>(
        <ProductCard
         key = {product.id}
         image = {product.image}
         name = {product.name}
         price = {product.price}
         description = {product.description}
         />
      ) )}
    </div>
  )
}

export default App;