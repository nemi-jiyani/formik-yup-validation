import React from 'react';
import { Link } from 'react-router-dom';
import { LOGIN_ROUTE } from '../constant/formRouter';
import { useFormik } from 'formik';
import { registerSchema } from '../utilities/validationSchemaConstant';

function Register(props) {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: registerSchema,
    onSubmit: (value, { resetForm }) => {
      console.log(value);
      resetForm();

    },

  })
  return (
    <main>
      <div className='w-25 border border-1 border-dark p-5 m-auto rounded mt-5'>
        <h2 className='text-center mb-4'>Registration</h2>
        <form action="" onSubmit={formik.handleSubmit}>
          <div className='mb-2'>
            <label htmlFor="name" className='form-label mb-1'>Name:</label>
            <input type="text" className={`form-control ${formik.errors.name ? "is-invalid" : ""}`} name="name" id="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              placeholder='Enter Your Name' />
            {formik.errors.name && <p className='invalid-feedback'>{formik.errors.name}</p>}
          </div>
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
          <div className='mb-2'>
            <label htmlFor="confirmPassword" className='form-label mb-1'>Confirm Password:</label>
            <input type="password" className={`form-control ${formik.errors.confirmPassword ? "is-invalid" : ""}`} name="confirmPassword" id="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              placeholder='Enter Confirm Password' />
            {formik.errors.confirmPassword && <p className='invalid-feedback'>{formik.errors.confirmPassword}</p>}
          </div>
          <div className='text-center mt-4'>
            <button type='submit' className='btn btn-dark px-5'>Submit</button>
          </div>
        </form>
        <div className='mt-3 text-center text-secondary'>
          <p>Already have an account? <Link to={LOGIN_ROUTE} className='text-dark'>Sign In</Link> </p>

        </div>
      </div>
    </main>
  );
}

export default Register;



