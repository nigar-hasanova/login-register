import classes from '../../assets/css/form.module.css'
import { Link, useNavigate } from 'react-router-dom'
import eyeSvg from '../../assets/icons/eye.svg'
import fb from '../../assets/icons/fb.svg'
import google from '../../assets/icons/google.svg'
import apple from '../../assets/icons/apple.svg'
import checkh from '../../assets/icons/checkh.svg'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSignUpMutation } from '../../store/auth'
import { useFormik } from 'formik'
import { registerSchema } from "../../validation/login";
import { setToken } from '../../store/slices/LoginSlice'
import toast from 'react-hot-toast'

export default function Form() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [register, { isLoading }] = useSignUpMutation();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      try {
        const data = await register({
          email: values.email,
          password: values.password,
          returnSecureToken: true
        }).unwrap();

        console.log(data);
        dispatch(setToken(data.idToken));
        toast.success('Hesab yaradıldı!', {
          duration: 4000,
          style: {
            background: '#4BB543',
            color: 'white',
          }
        })
        setTimeout(() => {
          navigate('/');
        }, 800)
      } catch (error) {
        console.log(error);
        toast.error('Email artıq istifadə olunur!', {
          duration: 4000,
          style: {
            background: '#FF4C4C',
            color: 'white',
          }
        });
      }
    }
  })


  return (
    <form onSubmit={formik.handleSubmit}>
      <div className={classes.formTop}>
        <h2>Register</h2>
        <p>Let’s get you all st up so you can access your personal account.</p>
      </div>
      <div className={classes.inputs}>
        <div className={classes.inputGrid}>
          <div className={classes.email}>
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder='John'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <small className="error-text">{formik.errors.firstName}</small>
            )}
          </div>
          <div className={classes.email}>
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder='Doe'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <small className="error-text">{formik.errors.lastName}</small>
            )}
          </div>
          <div className={classes.email}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder='john.doe@gmail.com'
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email && (
              <small className="error-text">{formik.errors.email}</small>
            )}
          </div>
          <div className={classes.email}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              name="phone"
              id="phone"
              placeholder="+1(xxx)xxxxxxx"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
            />
            {formik.touched.phone && formik.errors.phone && (
              <small className="error-text">{formik.errors.phone}</small>
            )}
          </div>
        </div>
        <div className={classes.password}>
          <div className={classes.passwordInp}>
            <label htmlFor="password">Password</label>

            <div className={classes.inputWrapper}>
              <input
                type={show ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
              />
              {formik.touched.password && formik.errors.password && (
                <small className="error-text">{formik.errors.password}</small>
              )}
              <img
                src={eyeSvg}
                alt="eye"
                className={classes.eyeIcon}
                onClick={() => setShow(!show)}

              />
            </div>
          </div>
        </div>
        <div className={classes.password}>
          <div className={classes.passwordInp}>
            <label htmlFor="confirmPassword">Confirm Password</label>

            <div className={classes.inputWrapper}>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.confirmPassword}
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <small className="error-text">{formik.errors.confirmPassword}</small>
              )}
              <img
                src={eyeSvg}
                alt="eye"
                className={classes.eyeIcon}
                onClick={() => setShow(!show)}

              />
            </div>
          </div>
        </div>
        <div className={classes.rem}>
          <div className={classes.remember}>
            <img src={checkh} alt="" />
            <p>I agree to all the Terms and Privacy Policies</p>
          </div>
        </div>
      </div>
      <div className={classes.btnWrapper}>

        <button type='submit'>
          {
            isLoading ? 'Loading...' : 'Create account'
          }
        </button>

        <div className={classes.formRegister}>
          <p>Already have an account?</p>
          <Link to={'/login'} className={classes.register}>Login</Link>
        </div>
      </div>

      <div className={classes.loginWith}>
        <hr />
        <p>Or Sign up with</p>
        <hr />
      </div>

      <div className={classes.mediaIcons}>
        <div className={classes.media}>
          <img src={fb} alt="fb" />
        </div>
        <div className={classes.media}>
          <img src={google} alt="google" />
        </div>
        <div className={classes.media}>
          <img src={apple} alt="apple" />
        </div>
      </div>

    </form>
  )
}
