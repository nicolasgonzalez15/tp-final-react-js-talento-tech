import { Link } from "react-router-dom"
import styles from '../PaginaNoEncontrada/PaginaNoEncontrada.module.css'

const PaginaNoEncontrada = ({codError,tituloError,msjError}) => {
  return (
    <>
    <div className={styles.stateContainer}>
      <span className={styles.notFoundCode}>{codError ?? "404"}</span>
      <h2>{tituloError ?? "Error"}</h2>
      <p>{msjError ?? "Lo sentimos, la página que buscas no existe."}</p>
      <Link to="/" className={styles.btnReturn}>
        Ir al inicio
      </Link>
    </div>
    
    </>
  )
}

export default PaginaNoEncontrada