import { CategorySliderProvider } from "../../context/CategorySliderContext"
import { useAuth } from "../../context/AuthContext";

export default function Profile() {

    const { currentUser, favorites } = useAuth();

    return(
        <CategorySliderProvider>
            <div className="flex justify-center items-center w-full h-dvh">
                <div className="w-9/10 h-full mt-55 border-2 border-white mx-auto rounded-2xl overflow-hidden flex">
                    {/* menu */}
                    <div className="w-1/4 bg-white dark:bg-[#040e25] p-4">
                        <ul className="*:block *:hover:bg-gray-100 dark:*:hover:bg-gray-950 *:last:hover:bg-red-200 dark:*:last:hover:bg-red-950 *:rounded-lg *:p-2 *:hover:cursor-pointer">
                            <li>Home</li>
                            <li>Edit Profile</li>
                            <li>Favorite</li>
                            <li>Ticket</li>
                            <li className="text-red-700">Logout</li>
                        </ul>
                    </div>
                    {/* page */}
                    <div className="w-full px-10">
                        <div className="w-full h-20 py-5 flex gap-10 items-center">
                            <div className="w-full h-full py-2 px-4 rounded-lg bg-white dark:bg-gray-900">user name : {currentUser.username}</div>
                            <div className="w-full h-full py-2 px-4 rounded-lg bg-white dark:bg-gray-900">user email : {currentUser.email}</div>
                        </div>
                        <h2 className="text-2xl font-extrabold">Favorite</h2>

                        <h2 className="text-2xl font-extrabold">Tickets</h2>

                    </div>
                </div>
            </div>
        </CategorySliderProvider>
    )
}