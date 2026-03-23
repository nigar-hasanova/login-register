import { replace, useNavigate } from "react-router-dom"


export default function Home() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/login', { replace: false })
    }

    return (
        <section className="home">
            <h1>HOME</h1>
            <button onClick={handleClick}>Login</button>
        </section>
    )
}
