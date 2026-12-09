import { Link } from 'react-router'

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">WhatsApp</Link>
      <span className="navbar-status">Mensajes personales</span>
    </header>
  )
}
