import { Link, useLocation } from "react-router-dom";
import { CategorySliderProvider } from "../../context/CategorySliderContext"

import ProfileHome from "./components/ProfileHome";
import ProfileFavorites from "./components/ProfileFavorites";
import ProfileTicket from "./components/ProfileTicket";

import { useAuth } from "../../context/AuthContext";
import ProfileEditUser from "./components/ProfileEditUser";

export default function Profile() {
    
    const { pathname } = useLocation()
    const { logout } = useAuth()

    const logoutHandler = () => {
        setTimeout(() => (
            location.href = '/'
        ) , 1)
        logout()
    }

    return(
        <CategorySliderProvider>
            <div className="flex justify-center items-center w-full h-dvh">
                <div className="w-9/10 h-full mt-55 border-2 border-white mx-auto rounded-2xl overflow-hidden flex">
                    {/* menu */}
                    <div className="min-w-1/4 bg-white dark:bg-[#040e25] p-4">
                        <ul className="*:block *:hover:bg-gray-100 dark:*:hover:bg-gray-950 *:last:hover:bg-red-200 dark:*:last:hover:bg-red-950 *:rounded-lg *:p-2 *:hover:cursor-pointer">
                            <Link to={'/profile'}><li>Home</li></Link>
                            <Link to={'/profile/editProfile'}><li>Edit Profile</li></Link>
                            <Link to={'/profile/favorite'}><li>Favorite</li></Link>
                            <Link to={'/profile/ticket'}><li>Ticket</li></Link>
                            <li className="text-red-700" onClick={() => logoutHandler()}>Logout</li>
                        </ul>
                    </div>
                    {/* page */}
                    <div className="w-full px-10">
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
        </CategorySliderProvider>
    )
}