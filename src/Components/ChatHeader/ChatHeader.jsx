import { Link } from 'react-router'

export default function ChatHeader(props) {
  return (
    <header className="chat-header">
      <Link to="/" className="back-link">‹</Link>
      <div className="avatar">{props.contact.nombre[0]}</div>
      <div className="chat-header-copy">
        <strong>{props.contact.nombre}</strong>
        <small>{props.contact.ultima_conexion} · {props.contact.estado}</small>
      </div>
      <Link className="profile-link" to={'/contact/' + props.contact.id + '/profile'}>Perfil</Link>
    </header>
  )
}
