import { Link } from "react-router-dom";
const PRODUCT = [
  { id: "p1", title: "product1" },
  { id: "p2", title: "product2" },
  { id: "p3", title: "product3" },
];
export default function Product() {
  return (
    <>
      <h1>The Product page</h1>
      <ul>
        {PRODUCT.map((item)=><li key={item.id}><Link to={`/products/${item.id}`}>{item.title}</Link></li>)}
      </ul>
    </>
  );
}
