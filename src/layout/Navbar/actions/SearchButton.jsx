import { CiSearch } from "react-icons/ci";

import { Link } from "react-router-dom";

export default function SearchButton() {

    return (

        <li className="relative">

            <Link to={'/AdvanceSearch'}>            
                <CiSearch
                    className="hover:cursor-pointer md:size-6 sm:size-5 size-6 "
                />
            </Link>

        </li>

    );

}