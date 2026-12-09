import { Link } from 'react-router'

export default function NotFoundScreen() {
  return (
    <main className="not-found">
      <h1>Página no encontrada · 404</h1>
      <Link to="/">Volver a los chats</Link>
    </main>
  )
}
