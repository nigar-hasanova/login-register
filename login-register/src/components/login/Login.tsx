import classes from '../../assets/css/login.module.css'
import loginImg from '../../assets/images/login.png'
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
                    <div className={classes.form}>
                        <Form />
                    </div>
                    <div className={classes.bodyImg}>
                        <img src={loginImg} alt="img" />
                    </div>
                </div>
            </div>
        </section>
    )
}
