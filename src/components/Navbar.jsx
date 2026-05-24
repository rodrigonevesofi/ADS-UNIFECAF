import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false)

  function fecharMenu() {
    setMenuAberto(false)
  }

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand" onClick={fecharMenu}>
          <div className="logo-space">
            <img src="/home/logo.webp" alt="Logo da UniFECAF" />
          </div>
          <div>
            <strong>UniFECAF</strong>
            <span>ANÁLISE E DESENVOLVIMENTO DE SISTEMAS</span>
          </div>
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir ou fechar menu"
        >
          ☰
        </button>

        <nav className={menuAberto ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" onClick={fecharMenu}>Home</NavLink>
          <NavLink to="/sobre" onClick={fecharMenu}>Sobre</NavLink>
          <NavLink to="/disciplinas" onClick={fecharMenu}>Disciplinas</NavLink>
          <NavLink to="/professores" onClick={fecharMenu}>Professores</NavLink>
          <NavLink to="/contato" onClick={fecharMenu}>Contato</NavLink>
        </nav>
      </div>
    </header>
  )
}
