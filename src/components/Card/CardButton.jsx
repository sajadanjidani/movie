import { useState } from "react";

import { FaPlus, FaHeart } from "react-icons/fa";

import Swal from "sweetalert2";

import { useAuth } from "../../context/AuthContext";

export default function CardButton({ id }) {
    const {
        toggleUserFavorite,
        isLoggedIn,
        favorites
    } = useAuth();

    const isFavorite = favorites.includes(id);

    const alertFunc = (title, icon = "error") => {
        Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true
        }).fire({
            icon,
            title
        });
    };

    const clickHandler = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!isLoggedIn) {
            alertFunc("Please login to manage your favorites.");
            return;
        }

        try {
            const result = toggleUserFavorite(id);

            if (result.isFavorite) {
                alertFunc(
                    "Movie added to favorites!",
                    "success"
                );
            } else {
                alertFunc(
                    "Movie removed from favorites!",
                    "error"
                );
            }
        } catch (error) {
            alertFunc(error.message);
        }
    };

    return (
        <div className="absolute z-50 w-15 h-15 border-b-8 border-r-8 border-[#EBFAFF] dark:border-[#030A1B] rounded-br-lg rounded-tl-lg">
            <div className="absolute -top-1.5 -left-1 w-16 h-16 border-8 border-[#EBFAFF] dark:border-[#030A1B] rounded-2xl flex justify-center items-center">

                <button
                    type="button"
                    onClick={clickHandler}
                    className="hover:cursor-pointer w-full h-full flex justify-center items-center"
                >
                    {isFavorite ? (
                        <FaHeart className="text-red-500 size-6" />
                    ) : (
                        <FaPlus className="text-white size-6" />
                    )}
                </button>

            </div>
        </div>
    );
}