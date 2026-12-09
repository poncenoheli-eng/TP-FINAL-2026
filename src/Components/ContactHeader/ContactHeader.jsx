import { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'

export default function ContactHeader() {
  const result = useContext(ContactContext)

  return (
    <div className="contact-header">
      <h1>Chats</h1>
      <label className="search-label" htmlFor="contact-search">Buscar un chat o iniciar uno nuevo</label>
      <input
        id="contact-search"
        type="search"
        value={result.searchText}
        onChange={function (event) { result.setSearchText(event.target.value) }}
        placeholder="Buscar un chat o iniciar uno nuevo"
      />
      <div className="chat-filters"><span>Todos</span><span>No leídos</span><span>Favoritos</span></div>
    </div>
  )
}
