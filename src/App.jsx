// layout
import Navbar from "./layout/Navbar/Navbar";
import Footer from "./layout/Footer/Footer";

// pages
import Home from "./pages/Home/Home";


export default function App () {
  return(
    <>
      <Navbar/>
      <Home />
      <Footer />
    </>
  )
}