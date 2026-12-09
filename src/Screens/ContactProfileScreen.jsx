import { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'

export default function ContactProfileScreen() {
  const result = useContext(ContactDetailContext)
  const contact = result.contact_selected

  if (!contact) {
    return <section className="not-selected"><h2>No encontramos ese contacto</h2></section>
  }

  return (
    <section className="profile-screen">
      <Link to={'/contact/' + contact.id}>‹ Volver al chat</Link>
      <div className="avatar avatar-large">{contact.nombre[0]}</div>
      <h1>{contact.nombre}</h1>
      <p>{contact.estado}</p>
      <small>Última conexión: {contact.ultima_conexion}</small>
    </section>
  )
}
