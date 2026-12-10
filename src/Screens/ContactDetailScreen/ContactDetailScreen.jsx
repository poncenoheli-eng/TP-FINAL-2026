import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import ContactHeader from '../../Components/ContactHeader/ContactHeader'
import MessagesList from '../../Components/MessagesList/MessagesList'
import NewMessageForm from '../../Components/NewMessageForm/NewMessageForm'
import './ContactDetailScreen.css'

export default function ContactDetailScreen() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  if (contact === null) {
    return (
      <div className='pantalla-centrada'>
        <h1>Contacto no encontrado</h1>
        <Link to={'/'}>Volver a los chats</Link>
      </div>
    )
  }

  return (
    <section className='chat'>
      <ContactHeader />
      <MessagesList />
      <NewMessageForm />
    </section>
  )
}
