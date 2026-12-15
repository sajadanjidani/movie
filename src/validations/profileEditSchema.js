import * as yup from "yup";

const profileEditSchema = yup.object({
    username: yup.string()
        .trim()
        .required("Please enter your username."),

    email: yup.string()
        .trim()
        .required("Please enter your email address.")
        .email("Please enter a valid email address."),

    password: yup.string()
        .transform(value => value === "" ? undefined : value)
        .optional()
        .min(8, "Password must be at least 8 characters."),

    confirmPassword: yup.string()
        .when("password", {
            is: value => Boolean(value),
            then: schema => schema
                .required("Please confirm your password.")
                .oneOf([yup.ref("password")], "Passwords do not match."),
            otherwise: schema => schema.optional()
        })
});

export default profileEditSchema;