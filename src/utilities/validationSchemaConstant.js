import * as Yup from 'yup';

const email = Yup.string().email('Enter valid E-mail').required("E-mail is required");

const password = Yup.string().min(6 ,"Password must be at least 6 characters").required("Password is required");

export const registerSchema = Yup.object({
    name: Yup.string().min(2,'Name at least 2 characters').required("Name is required"),
    email,
    password,
    confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords must match").required("Confirm Password is required")
});

export const loginSchema = Yup.object({
    email,
    password
});