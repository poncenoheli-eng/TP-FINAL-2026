import { Link } from 'react-router'

export default function ContactItem(props) {
  return (
    <Link className="contact-item" to={'/contact/' + props.contact.id}>
      <div className="avatar">{props.contact.nombre[0]}</div>
      <div className="contact-item-copy">
        <div className="contact-item-top"><strong>{props.contact.nombre}</strong><small>{props.contact.ultima_conexion}</small></div>
        <p>{props.lastMessage}</p>
      </div>
    </Link>
  )
}
