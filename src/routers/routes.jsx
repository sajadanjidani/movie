import Home from "../pages/Home/Home"
import Movies from "../pages/Movies/Movies"
import FAQ from "../pages/FAQ/FAQ"
import AdvanceSearch from "../pages/AdvanceSearch/AdvanceSearch"
import MovieDetails from "../pages/MovieDetails/MovieDetails"
import Register from "../pages/Register/Register"
import Login from "../pages/Login/Login"
import Profile from "../pages/Profile/Profile"
import E404 from "../pages/E404/E404"

const routes = [
    {path : '/', element : <Home/>},
    {path : '/Movies', element : <Movies/>},
    {path : '/Series', element : <Movies/>},
    {path : '/FAQ', element : <FAQ/>},
    {path : '/AdvanceSearch', element : <AdvanceSearch/>},
    {path : '/movie/:id', element : <MovieDetails/>},
    {path : '/register', element : <Register/>},
    {path : '/login', element : <Login/>},
    {path : '/profile', element : <Profile/>},
    {path : '/profile/:path', element : <Profile/>},
    {path : '/*', element : <E404/>},
]

export default routes