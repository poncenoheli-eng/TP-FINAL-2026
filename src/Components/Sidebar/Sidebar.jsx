import Navbar from '../Navbar/Navbar'
import ContactHeader from '../ContactHeader/ContactHeader'
import ContactList from '../ContactList/ContactList'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Navbar />
      <ContactHeader />
      <ContactList />
    </aside>
  )
}
