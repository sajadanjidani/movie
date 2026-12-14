import { FaUser } from "react-icons/fa6";
// import UserDropdown from "./UserDropdown";

import { useAuth } from '../../../context/AuthContext'
import { Link } from "react-router-dom";

export default function UserButton(){
    const { currentUser, isLoggedIn, logout } = useAuth()

    console.log('Current User:', currentUser)
    console.log('Is Logged In:', isLoggedIn)

    return (

        // <li className="relative group">
        
        // <FaUser
        //     className="hover:cursor-pointer md:size-6 sm:size-5 size-6"
        // />
        
        //     {
        //         isLoggedIn &&
        //         <UserDropdown user={user}/>
        //     }

        // </li>

        <div>
            {isLoggedIn ? (
                <>
                    <span>{currentUser.username}</span>
                    <button onClick={logout}>Logout</button>
                </>
            ) : (
                <Link to={'/regester'}>
                    <FaUser className="hover:cursor-pointer md:size-6 sm:size-5 size-6"/>
                </Link>
            )}
        </div>

    )

}