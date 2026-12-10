import { Outlet } from 'react-router'
import MenuLateral from '../../Components/MenuLateral/MenuLateral'
import Sidebar from '../../Components/Sidebar/Sidebar'
import './HomeScreen.css'

export default function HomeScreen() {
  return (
    <div className='app-shell'>
      <MenuLateral />
      <Sidebar />
      <main className='conversation'>
        <Outlet />
      </main>
    </div>
  )
}
