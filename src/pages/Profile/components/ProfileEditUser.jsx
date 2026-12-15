import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuth } from "../../../context/AuthContext";
import profileEditSchema from "../../../validations/profileEditSchema";

export default function ProfileEditUser() {

    const { currentUser, updateProfile } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(profileEditSchema),
        defaultValues: {
            username: currentUser.username,
            email: currentUser.email,
            password: "",
            confirmPassword: ""
        }
    });

    // Alert
    const alertFunc = (alertTitle, icon = "error") => {
        Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        }).fire({
            icon,
            title: alertTitle
        });
    };

    // Submit
    const submitHandler = (data) => {
        try {
            const { confirmPassword, ...userData } = data;

            if (!userData.password) {
                delete userData.password;
            }

            updateProfile(currentUser.id, userData);

            alertFunc(
                "Your profile has been updated successfully!",
                "success"
            );

        } catch (error) {
            alertFunc(error.message);
        }
    };

    return (
        <div className="w-full h-full flex justify-center items-center">

            <form
                onSubmit={handleSubmit(submitHandler)}
                className="grid w-8/10 h-full gap-5 py-8"
            >

                {/* Username */}
                <div>
                    <label>Username:</label>

                    <input
                        {...register("username")}
                        className="block w-full h-10 mt-2 px-5 bg-white rounded-lg"
                        type="text"
                        placeholder="username"
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {errors.username?.message}
                    </p>
                </div>

                {/* Email */}
                <div>
                    <label>Email:</label>

                    <input
                        {...register("email")}
                        className="block w-full h-10 mt-2 px-5 bg-white rounded-lg"
                        type="email"
                        placeholder="email"
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {errors.email?.message}
                    </p>
                </div>

                {/* Password */}
                <div>
                    <label>New Password:</label>

                    <input
                        {...register("password")}
                        className="block w-full h-10 mt-2 px-5 bg-white rounded-lg"
                        type="password"
                        placeholder="new password"
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {errors.password?.message}
                    </p>
                </div>

                {/* Confirm Password */}
                <div>
                    <label>Confirm New Password:</label>

                    <input
                        {...register("confirmPassword")}
                        className="block w-full h-10 mt-2 px-5 bg-white rounded-lg"
                        type="password"
                        placeholder="confirm new password"
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {errors.confirmPassword?.message}
                    </p>
                </div>

                {/* Submit */}
                <button
                    className="block w-40 h-12 rounded-xl text-center bg-white mt-5 mx-auto hover:cursor-pointer"
                    type="submit"
                >
                    Edit Profile
                </button>

            </form>

        </div>
    );
}