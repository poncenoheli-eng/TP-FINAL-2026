import { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactItem from '../ContactItem/ContactItem'

export default function ContactList() {
  const result = useContext(ContactContext)
  const contacts = result.contacts

  if (contacts.length === 0) {
    return <span className="empty-list">No hay contactos agregados</span>
  }

  const contactListJSX = []

  for (const contact of contacts) {
    const ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
    const nombreCoincide = contact.nombre.includes(result.searchText)

    if (nombreCoincide) {
      contactListJSX.push(
        <ContactItem key={contact.id} contact={contact} lastMessage={ultimo_mensaje} />
      )
    }
  }

  return <div className="contact-list">{contactListJSX}</div>
}
