import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuth } from "../../context/AuthContext";

import loginSchema from "../../validations/loginSchema";
import { Link , useNavigate } from "react-router-dom";

export default function Login() {

    const { login: loginUser } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(loginSchema)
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
            loginUser(data.email, data.password);

            alertFunc(
                "You have successfully logged in! Welcome back. 🎉",
                "success"
            );

            setTimeout(() => (
                navigate("/", { replace: true })
            ) , 3000)

        } catch (error) {
            if (error.message === "User not found") {
                alertFunc("No account found with this email address.");
            } else if (error.message === "Incorrect password") {
                alertFunc("Incorrect password. Please try again.");
            } else {
                alertFunc("Something went wrong. Please try again.");
            }
        }
    };

    return(
        <div className="w-full lg:h-dvh md:h-150 bg-linear-30 bg-blue-300 dark:bg-blue-950 from-5% to-blue-800 pt-30">

            <div className="w-8/10 h-7/10 rounded-4xl bg-white/20 dark:bg-[#1A1919]/30 m-auto">

                <form
                    onSubmit={handleSubmit(submitHandler)}
                    className="grid w-8/10 h-full gap-5 m-auto py-8 *:px-5 *:mx-auto"
                >

                    {/* Email */}
                    <div className="w-full md:w-8/10">
                        <input
                            {...register("email")}
                            className="w-full min-h-12 px-4 rounded-2xl border border-white"
                            type="email"
                            placeholder="email"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.email?.message}
                        </p>
                    </div>

                    {/* Password */}
                    <div className="w-full md:w-8/10">
                        <input
                            {...register("password")}
                            className="w-full min-h-12 px-4 rounded-2xl border border-white"
                            type="password"
                            placeholder="password"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.password?.message}
                        </p>
                    </div>

                    {/* Submit */}
                    <button className="w-9/12 md:max-h-12 min-h-12 rounded-2xl border border-white" type="submit">
                        Login
                    </button>

                    <p className="md:text-md text-sm">Don't have an account yet ? <Link to={'/register'}>Sign up</Link></p>
                    
                </form>

            </div>

        </div>
    )
}