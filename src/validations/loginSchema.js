import * as yup from "yup";

const loginSchema = yup.object({
    email: yup
        .string()
        .trim()
        .required("Please enter your email address.")
        .email("Please enter a valid email address."),

    password: yup
        .string()
        .required("Please enter your password.")
});

export default loginSchema;