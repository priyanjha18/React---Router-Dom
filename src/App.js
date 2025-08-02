import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./Pages/Home";
import Product from "./Pages/Product";
import RootLayout from "./Pages/Root";
import ErrorPage from "./Pages/Error";
import ProductDetailPage from "./Pages/ProductDetail";
// const routeDefinition = createRoutesFromElements(
//   <Route>
//     <Route path="/" element={<HomePage></HomePage>}></Route>
//     <Route path="/products" element={<Product></Product>}></Route>

//   </Route>
// );
const router = createBrowserRouter([
  {path:"/",element:<RootLayout></RootLayout>,errorElement:<ErrorPage></ErrorPage>,children:[
    { index:true, element: <HomePage></HomePage> },
    { path: "products", element: <Product></Product> },
  {path:"products/:productId",element:<ProductDetailPage></ProductDetailPage>}]}
]);
function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
