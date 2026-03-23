import classes from '../../assets/css/login.module.css'
import signUpImg from '../../assets/images/signUp.png'
import logo from '../../assets/icons/logo.svg'
import Form from './Form'

export default function Login() {
    return (
        <section className={classes.page}>
            <div className="container">
                <div className={classes.loginPageHeader}>
                    <div className={classes.logo}>
                        <img src={logo} alt="img" />
                        <p>Your Logo</p>
                    </div>
                </div>
                <div className={classes.pageBody}>
                    <div className={classes.bodyImg}>
                        <img src={signUpImg} alt="img" />
                    </div>
                    <div className={classes.form}>
                        <Form />
                    </div>
                </div>
            </div>
        </section>
    )
}
