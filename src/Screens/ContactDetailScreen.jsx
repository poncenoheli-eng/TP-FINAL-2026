import { useContext } from 'react'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import ChatHeader from '../Components/ChatHeader/ChatHeader'
import MessagesList from '../Components/MessagesList/MessagesList'
import NewMessageForm from '../Components/NewMessageForm/NewMessageForm'

export default function ContactDetailScreen() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  if (!contact) {
    return <section className="not-selected"><h2>No encontramos ese contacto</h2></section>
  }

  return (
    <section className="contact-detail-screen">
      <ChatHeader contact={contact} />
      <MessagesList messages={contact.mensajes} />
      <NewMessageForm contactId={contact.id} />
    </section>
  )
}
