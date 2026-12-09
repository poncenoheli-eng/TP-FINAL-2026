import { Link } from 'react-router'

export default function MenuLateral() {
  return (
    <nav className="side-menu" aria-label="Menú principal">
      <Link to="/" aria-label="Chats">◉</Link>
      <Link to="/login" aria-label="Iniciar sesión">♙</Link>
      <Link to="/register" aria-label="Registrarse">⚙</Link>
    </nav>
  )
}
