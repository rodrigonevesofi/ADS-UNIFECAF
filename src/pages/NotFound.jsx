import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-box">
        <h1>404</h1>
        <p>A página que você tentou acessar não foi encontrada.</p>
        <Link to="/" className="button primary">Voltar para a Home</Link>
      </div>
    </section>
  )
}
