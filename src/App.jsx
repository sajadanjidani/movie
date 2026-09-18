// routes
import routes from "./routers/routes";
import { useRoutes } from "react-router-dom";

// layout
import Navbar from "./layout/Navbar/Navbar";
import Footer from "./layout/Footer/Footer";



export default function App () {

  let router = useRoutes(routes)

  return(
    <>
      <Navbar/>
      {router}
      <Footer />
    </>
  )
}