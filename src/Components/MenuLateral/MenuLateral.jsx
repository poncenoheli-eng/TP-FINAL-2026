import React from 'react'
import { Link } from 'react-router'
import './MenuLateral.css'

export default function MenuLateral(props) {
  let clase_menu = 'menu'
  if (props.ocultarEnCelular === true) {
    clase_menu = 'menu menu-oculto-celular'
  }

  return (
    <nav className={clase_menu} aria-label='Menú principal'>
      <Link to='/' className='menu-item' aria-label='Chats' title='Chats'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 5h16v11H8l-4 4z' /></svg>
        <span>Chats</span>
      </Link>
      <Link to='/feature/llamadas' className='menu-item' aria-label='Llamadas' title='Llamadas'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 3h4l2 5-3 2a15 15 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2C10 19 5 14 4 5c0-1 1-2 2-2z' /></svg>
        <span>Llamadas</span>
      </Link>
      <Link to='/feature/estados' className='menu-item' aria-label='Estados' title='Estados'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='4' /><path d='M12 2a10 10 0 1 0 10 10M12 6a6 6 0 1 0 6 6' /></svg>
        <span>Estados</span>
      </Link>
      <Link to='/feature/mensajes' className='menu-item' aria-label='Mensajes' title='Mensajes'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3a9 9 0 0 0-7 15l-1 3 4-1a9 9 0 1 0 4-17z' /><circle cx='8' cy='12' r='.8' /><circle cx='12' cy='12' r='.8' /><circle cx='16' cy='12' r='.8' /></svg>
        <span>Mensajes</span>
      </Link>
      <Link to='/feature/comunidades' className='menu-item' aria-label='Comunidades' title='Comunidades'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><circle cx='9' cy='8' r='3' /><circle cx='17' cy='9' r='2.5' /><path d='M2 20c0-4 3-6 7-6s7 2 7 6M16 14c3 0 6 2 6 5v1h-4' /></svg>
        <span>Comunidades</span>
      </Link>
      <span className='menu-separador' aria-hidden='true' />
      <Link to='/feature/ia' className='menu-item menu-ia' aria-label='Asistente' title='Asistente'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 2v4m0 12v4M2 12h4m12 0h4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8m0-14.2-2.8 2.8m-8.6 8.6-2.8 2.8' /><circle cx='12' cy='12' r='4' /></svg>
        <span>Asistente</span>
      </Link>
      <Link to='/feature/archivos' className='menu-item' aria-label='Archivos' title='Archivos'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><rect x='6' y='3' width='15' height='16' rx='1' /><path d='M3 7v14h14M9 15l3-3 2 2 2-3 3 5H9z' /></svg>
        <span>Archivos</span>
      </Link>
      <Link to='/feature/perfil' className='menu-item menu-perfil' aria-label='Perfil' title='Perfil'>
        <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='8' r='4' /><path d='M4 21c0-4 4-6 8-6s8 2 8 6' /></svg>
        <span>Perfil</span>
      </Link>
    </nav>
  )
}
