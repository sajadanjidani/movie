import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuth } from "../../context/AuthContext";

import registerSchema from "../../validations/registerSchema";
import { Link , useNavigate } from "react-router-dom";

export default function Register() {

    const { register: registerUser } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(registerSchema)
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

            registerUser(userData);

            alertFunc(
                "Your account has been created successfully! Welcome aboard. 🎉",
                "success"
            );

            setTimeout(() => (
                navigate("/", { replace: true })
            ) , 3000)

        } catch (error) {
            alertFunc(error.message);
        }
    };

    return (
        <div className="w-full lg:h-dvh md:h-180 bg-linear-30 bg-blue-300 dark:bg-blue-950 from-5% to-blue-800 pt-30">

            <div className="w-8/10 h-9/10 rounded-4xl bg-white/20 dark:bg-[#1A1919]/30 m-auto">

                <form
                    onSubmit={handleSubmit(submitHandler)}
                    className="grid w-8/10 h-full gap-5 m-auto py-8 *:px-5 *:mx-auto"
                >

                    {/* Username */}
                    <div className="w-full md:w-8/10">
                        <input
                            {...register("username")}
                            className="w-full min-h-12 px-4 rounded-2xl border border-white"
                            type="text"
                            placeholder="username"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.username?.message}
                        </p>
                    </div>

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

                    {/* Confirm Password */}
                    <div className="w-full md:w-8/10">
                        <input
                            {...register("confirmPassword")}
                            className="w-full min-h-12 px-4 rounded-2xl border border-white"
                            type="password"
                            placeholder="confirm password"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.confirmPassword?.message}
                        </p>
                    </div>

                    {/* Submit */}
                    <button className="w-9/12 min-h-12 rounded-2xl border border-white" type="submit">
                        Register
                    </button>

                    <p className="md:text-md text-sm">Already have an account ? <Link to={'/login'}>Log in</Link></p>
                    
                </form>

            </div>

        </div>
    );
}