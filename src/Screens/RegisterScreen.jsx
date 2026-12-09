import { Link } from 'react-router'

export default function RegisterScreen() {
  return (
    <main className="simple-screen">
      <Link to="/">‹ Volver a los chats</Link>
      <h1>Crear una cuenta</h1>
      <p>Esta pantalla es una demostración para el flujo de navegación.</p>
    </main>
  )
}
