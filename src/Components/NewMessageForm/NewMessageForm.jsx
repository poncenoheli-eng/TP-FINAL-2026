import { useContext, useState } from 'react'
import { ContactContext } from '../../Context/ContactContext'

export default function NewMessageForm(props) {
  const contactContextValues = useContext(ContactContext)
  const [content, setContent] = useState('')

  function manejarCambio(event) {
    setContent(event.target.value)
  }

  function manejarEnvio(event) {
    event.preventDefault()
    if (content !== '') {
      contactContextValues.addMessage(props.contactId, content)
      setContent('')
    }
  }

  return (
    <form className="new-message-form" onSubmit={manejarEnvio}>
      <label className="search-label" htmlFor="new-message">Escribí un mensaje</label>
      <input id="new-message" name="content" value={content} onChange={manejarCambio} placeholder="Escribí un mensaje" />
      <button type="submit" aria-label="Enviar mensaje">➤</button>
    </form>
  )
}
