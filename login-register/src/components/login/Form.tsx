import classes from '../../assets/css/form.module.css'
import { Link, useNavigate } from 'react-router-dom'
import eyeSvg from '../../assets/icons/eye.svg'
import fb from '../../assets/icons/fb.svg'
import google from '../../assets/icons/google.svg'
import apple from '../../assets/icons/apple.svg'
import checkh from '../../assets/icons/checkh.svg'
import { useFormik } from 'formik'
import { useDispatch } from 'react-redux'
import { useSignInMutation } from '../../store/auth'
import loginSchema from '../../validation/login'
import { setToken } from '../../store/slices/LoginSlice'

export default function Form() {
  const navigate = useNavigate();
  const [login, { isLoading }] = useSignInMutation();
  const dispatch = useDispatch();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      try {
        const data = await login({
          ...values,
          returnSecureToken: true
        }).unwrap();

        console.log(data);
        dispatch(setToken(data.idToken));
        setTimeout(() => {
          navigate('/');
        }, 800)
      } catch (error) {
        console.log(error);
      }
    }
  })
  return (
    <form onSubmit={formik.handleSubmit}>
      <div className={classes.formTop}>
        <h2>Login</h2>
        <p>Login to access your travelwise  account</p>
      </div>
      <div className={classes.inputs}>
        <div className={classes.email}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder='john.doe@gmail.com'
          />
        </div>
        <div className={classes.password}>
          <div className={classes.passwordInp}>
            <label htmlFor="password">Password</label>

            <div className={classes.inputWrapper}>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
              />
              <img
                src={eyeSvg}
                alt="eye"
                className={classes.eyeIcon}
              />
            </div>
          </div>
        </div>
        <div className={classes.rem}>
          <div className={classes.remember}>
            <img src={checkh} alt="" />
            <p>Remember me</p>
          </div>
          <Link to={'/'} className={classes.forgot}>Forgot Password?</Link>
        </div>
      </div>
      <div className={classes.btnWrapper}>

        <button type='submit'>
          {
            isLoading ? 'Loading...' : 'Login'
          }
        </button>

        <div className={classes.formRegister}>
          <p>Don’t have an account yet?</p>
          <Link to={'/register'} className={classes.register}>Sign Up</Link>
        </div>
      </div>

      <div className={classes.loginWith}>
        <hr />
        <p>Or login with</p>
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
