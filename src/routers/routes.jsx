import Home from "../pages/Home/Home"
import Movies from "../pages/Movies/Movies"
import FAQ from "../pages/FAQ/FAQ"

const routes = [
    {path : '/', element : <Home/>},
    {path : '/Movies', element : <Movies/>},
    {path : '/Series', element : <Movies/>},
    {path : '/FAQ', element : <FAQ/>},
]

export default routes