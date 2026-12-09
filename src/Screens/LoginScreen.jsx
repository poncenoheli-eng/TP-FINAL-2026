import { Link } from 'react-router'

export default function LoginScreen() {
  return (
    <main className="simple-screen">
      <Link to="/">‹ Volver a los chats</Link>
      <h1>Iniciar sesión</h1>
      <p>Esta pantalla es una demostración para el flujo de navegación.</p>
    </main>
  )
}
