import { FaUser } from "react-icons/fa6";
import UserDropdown from "./UserDropdown";

import { useAuth } from '../../../context/AuthContext'
import { Link , useNavigate } from "react-router-dom";

export default function UserButton(){
    const { currentUser, isLoggedIn, logout } = useAuth()

    const navigate = useNavigate();

    const profileHandler = () => {
        navigate("/profile")
    }

    return (

        <div>
            {isLoggedIn ? (
                <li className="relative group">
        
                    <FaUser
                        onClick={() => profileHandler()}
                        className="hover:cursor-pointer md:size-6 sm:size-5 size-6"
                    />
        
                    {
                        isLoggedIn &&
                        <UserDropdown user={currentUser} logout={logout}/>
                    }
                </li>
            ) : (
                <Link to={'/register'}>
                    <FaUser className="hover:cursor-pointer md:size-6 sm:size-5 size-6"/>
                </Link>
            )}
        </div>

    )

}