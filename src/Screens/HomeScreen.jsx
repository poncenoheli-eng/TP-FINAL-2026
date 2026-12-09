import { Outlet } from 'react-router'
import MenuLateral from '../Components/MenuLateral/MenuLateral'
import Sidebar from '../Components/Sidebar/Sidebar'

export default function HomeScreen() {
  return (
    <div className="app-shell">
      <MenuLateral />
      <Sidebar />
      <main className="conversation"><Outlet /></main>
    </div>
  )
}
