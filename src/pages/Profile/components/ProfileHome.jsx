export default function ProfileHome () {
    return(
        <>  
            <div className="w-full px-10">
                <div className="w-full h-20 py-5 flex gap-10 items-center">
                    <div className="w-full h-full py-2 px-4 rounded-lg bg-white dark:bg-gray-900">user name : {currentUser.username}</div>
                    <div className="w-full h-full py-2 px-4 rounded-lg bg-white dark:bg-gray-900">user email : {currentUser.email}</div>
                </div>
                <h2 className="text-2xl font-extrabold">Favorite</h2>

                <h2 className="text-2xl font-extrabold">Tickets</h2>

            </div>
        </>
    )
}