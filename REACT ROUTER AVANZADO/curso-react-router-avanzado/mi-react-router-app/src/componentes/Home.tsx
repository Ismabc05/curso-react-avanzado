import { Link, useNavigate } from "react-router-dom"


const Home: React.FC = () => {

    const navigate = useNavigate()

    const goToAbout = () => {
      navigate("/about")
    }

    return(
        <section>
            <h2>HOMEPAGE</h2>
            <ul>
              <li><Link to="/product/1">PRODUCT 1</Link></li>
              <li><Link to="/product/2">PRODUCT 2</Link></li>
            </ul>

            <button onClick={goToAbout}>Ir a About</button>
        </section>
    )
}

export { Home }