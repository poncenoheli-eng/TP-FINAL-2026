import { createContext, useState } from 'react'
import { initialContactState } from '../data/contactData'

export const ContactContext = createContext()

export function ContactContextProvider(props) {
  const [contacts, setContacts] = useState(initialContactState)
  const [searchText, setSearchText] = useState('')

  function getContactById(contact_id) {
    for (const contact of contacts) {
      if (Number(contact.id) === Number(contact_id)) {
        return contact
      }
    }
    return null
  }

  function addMessage(contact_id, content) {
    const clonedContacts = [...contacts]

    for (let i = 0; i < clonedContacts.length; i++) {
      if (Number(clonedContacts[i].id) === Number(contact_id)) {
        const clonedMessages = [...clonedContacts[i].mensajes]
        clonedMessages.push({
          autor: 'YO',
          contenido: content,
          estado: 'ENVIADO',
          fecha: 'Ahora'
        })
        clonedContacts[i] = {
          ...clonedContacts[i],
          mensajes: clonedMessages,
          ultima_conexion: 'Ahora'
        }
      }
    }

    setContacts(clonedContacts)
  }

  const providerValues = {
    contacts: contacts,
    searchText: searchText,
    setSearchText: setSearchText,
    getContactById: getContactById,
    addMessage: addMessage
  }

  return (
    <ContactContext.Provider value={providerValues}>
      {props.children}
    </ContactContext.Provider>
  )
}
