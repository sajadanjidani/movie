import Home from "../pages/Home/Home"
import Movies from "../pages/Movies/Movies"
import FAQ from "../pages/FAQ/FAQ"
import AdvanceSearch from "../pages/AdvanceSearch/AdvanceSearch"

const routes = [
    {path : '/', element : <Home/>},
    {path : '/Movies', element : <Movies/>},
    {path : '/Series', element : <Movies/>},
    {path : '/FAQ', element : <FAQ/>},
    {path : '/AdvanceSearch', element : <AdvanceSearch/>},
]

export default routes