import { useNotification } from "../hooks/useNotification"

const NotificationButton: React.FC = () => {

    const { showNotification } = useNotification();

    return(
        <button onClick={() => showNotification("✅ La Transaccion fue exitosa")}>Confirmar transaccion</button>
    )
}

export { NotificationButton }