import { IoFish } from "react-icons/io5";
import { Link } from "react-router-dom";

export default function E404 () {
    return(
        <div className="flex justify-center items-center w-full lg:h-dvh md:h-120 mt-10 md:mt-0">
            <div className="w-6/10 h-6/10 pt-10 text-center">
                <h1 className="font-extrabold text-9xl">404</h1>
                <IoFish className="text-orange-500 size-20 mx-auto"/>
                <h2 className="font-extrabold text-6xl">Are you lost ?</h2>
                <p className="py-1">THE PAGE YOU'RE LOOKING FOR DOESN'T EXIST :(</p>
                <Link to={'/'} className="block w-fit mx-auto py-2 px-8 mt-2 rounded-lg bg-blue-200">Go Home</Link>
            </div>
        </div>
    )
}