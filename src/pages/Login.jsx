import React from 'react';
import { useFormik } from 'formik';
import { loginSchema } from '../utilities/validationSchemaConstant';
import { Link } from 'react-router-dom';
import { REGISTER_ROUTE } from '../constant/formRouter';

function Login(props) {
    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema: loginSchema,
        onSubmit: (value, { resetForm }) => {
            console.log(value);
            resetForm();
        },

    })

    return (
        <main>
            <div className='w-25 border border-1 border-dark p-5 m-auto rounded mt-5'>
                <h2 className='text-center'>Login</h2>
                <form action="" onSubmit={formik.handleSubmit}>
                    <div className='mb-2'>
                        <label htmlFor="email" className='form-label mb-1'>Email:</label>
                        <input type="text" className={`form-control ${formik.errors.email ? "is-invalid" : ""}`} name="email" id="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            placeholder='Enter Your Email' />
                        {formik.errors.email && <p className='invalid-feedback'>{formik.errors.email}</p>}
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="password" className='form-label mb-1'>Password:</label>
                        <input type="password" className={`form-control ${formik.errors.password ? "is-invalid" : ""}`} name="password" id="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            placeholder='Enter Your Password' />
                        {formik.errors.password && <p className='invalid-feedback'>{formik.errors.password}</p>}
                    </div>
                    <div className='text-center mt-4'>
                        <button type='submit' className='btn btn-dark px-5'>Submit</button>
                    </div>
                </form>
                <div className='mt-3 text-center text-secondary'>
                    <p>Create a new account? <Link to={REGISTER_ROUTE} className='text-dark'>Sign Up</Link> </p>

                </div>
            </div>
        </main>
    );
}

export default Login;