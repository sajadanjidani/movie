import Home from "../pages/Home/Home"
import Movies from "../pages/Movies/Movies"

const routes = [
    {path : '/', element : <Home/>},
    {path : '/Movies', element : <Movies/>},
    {path : '/Series', element : <Movies/>},
]

export default routes