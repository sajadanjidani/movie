import { Link, useLocation , useNavigate } from "react-router-dom";
import { CategorySliderProvider } from "../../context/CategorySliderContext"

import ProfileHome from "./components/ProfileHome";
import ProfileFavorites from "./components/ProfileFavorites";
import ProfileTicket from "./components/ProfileTicket";

import { useAuth } from "../../context/AuthContext";
import ProfileEditUser from "./components/ProfileEditUser";

export default function Profile() {
    
    const { pathname } = useLocation()
    const { logout } = useAuth()
    const navigate = useNavigate();


    const logoutHandler = () => {
        setTimeout(() => (
            navigate("/", { replace: true })
        ) , 1)
        logout()
    }

    return(
        <CategorySliderProvider>
            <div className="flex justify-center items-center w-full lg:h-auto md:h-180">
                <div className="w-9/10 h-full mt-55 border-2 border-white mx-auto rounded-2xl overflow-hidden flex">
                    {/* menu */}
                    <div className="w-full sm:min-w-1/4 sm:max-w-1/4 bg-white dark:bg-[#040e25] p-4">
                        <ul className="*:block *:hover:bg-gray-100 dark:*:hover:bg-gray-950 *:last:hover:bg-red-200 dark:*:last:hover:bg-red-950 *:rounded-lg *:p-2 *:hover:cursor-pointer">
                            <Link to={'/profile'}><li>Home</li></Link>
                            <Link to={'/profile/editProfile'}><li>Edit Profile</li></Link>
                            <Link to={'/profile/favorite'}><li>Favorite</li></Link>
                            <Link to={'/profile/ticket'}><li>Ticket</li></Link>
                            <li className="text-red-700" onClick={() => logoutHandler()}>Logout</li>
                        </ul>
                    </div>
                    {/* page */}
                    <div className="hidden md:block w-full px-10 pb-3">
                        {pathname === '/profile' && (
                            <ProfileHome/>
                        )}
                        {pathname === '/profile/editProfile' && (
                            <ProfileEditUser/>
                        )}
                        {pathname === '/profile/favorite' && (
                            <ProfileFavorites/>
                        )}
                        {pathname === '/profile/ticket' && (
                            <ProfileTicket/>
                        )}
                    </div>
                </div>
            </div>
            {/* page mobile size */}
            <div className="w-9/10 h-auto mx-auto my-5 rounded-xl border-2 border-white px-2 pb-2 sm:hidden">
                        {pathname === '/profile' && (
                            <ProfileHome/>
                        )}
                        {pathname === '/profile/editProfile' && (
                            <ProfileEditUser/>
                        )}
                        {pathname === '/profile/favorite' && (
                            <ProfileFavorites/>
                        )}
                        {pathname === '/profile/ticket' && (
                            <ProfileTicket/>
                        )}
            </div>
        </CategorySliderProvider>
    )
}