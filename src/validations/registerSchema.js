import * as yup from "yup";

const registerSchema = yup.object({
    username: yup
        .string()
        .trim()
        .required("Please enter your username."),

    email: yup
        .string()
        .trim()
        .required("Please enter your email address.")
        .email("Please enter a valid email address."),

    password: yup
        .string()
        .required("Please enter your password.")
        .min(8, "Password must be at least 8 characters."),

    confirmPassword: yup
        .string()
        .required("Please confirm your password.")
        .oneOf([yup.ref("password")], "Passwords do not match.")
});

export default registerSchema;