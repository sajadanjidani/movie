// routes
import routes from "./routers/routes";
import { useRoutes } from "react-router-dom";

// layout
import Navbar from "./layout/Navbar/Navbar";
import Footer from "./layout/Footer/Footer";



export default function App () {

  let router = useRoutes(routes)

  return(
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1">
                {router}
            </main>

            <Footer />
        </div>
  )
}