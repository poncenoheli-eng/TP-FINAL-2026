import React from 'react'
import whatsappLogo from '../../assets/Whatsapp app icon Pink glass.jpg'
import './NotContactSelected.css'

export default function NotContactSelected() {
  return (
    <section className='layout-vacio'>
      <img src={whatsappLogo} alt='' width='80' height='80' />
      <h2>WhatsApp Web</h2>
      <p>Aún no seleccionaste ningún contacto.</p>
    </section>
  )
}
