import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom";


const Product: React.FC = () => {

    const {id} = useParams<{id: string}>();
    const navegar = useNavigate()

    const  atras = () => {
        navegar("/")
    }
    
    return(
        <section>
           <h2>PRODUCT {id}</h2> 
           <button onClick={atras}>IR A HOME</button>
        </section>
    )
}

export { Product }