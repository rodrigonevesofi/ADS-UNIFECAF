import PageHeader from '../components/PageHeader.jsx'

export default function Contato() {
  return (
    <>
      <PageHeader
        title="Contato"
        text="Informações de atendimento da UniFECAF."
      />

      <section className="content-section">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2>UniFECAF</h2>
            <p>
              A UniFECAF atende alunos e interessados pelo WhatsApp e também possui
              atendimento presencial na unidade sede em Taboão da Serra.
            </p>

            <div className="contact-item">
              <span>Telefone / Ouvidoria</span>
              <strong>(11) 4210-4950</strong>
            </div>

            <div className="contact-item">
              <span>WhatsApp</span>
              <strong>(11) 4210-4950</strong>
            </div>

            <div className="contact-item">
              <span>Endereço</span>
              <strong>Av. Vida Nova, 166 - Jardim Maria Rosa, Taboão da Serra - SP</strong>
            </div>
          </div>

          <div className="contact-card green-card">
            <h2>Horários</h2>
            <p><strong>Atendimento on-line:</strong> segunda a sexta, das 09h às 19h.</p>
            <p><strong>Atendimento presencial:</strong> segunda a sexta, das 07h às 21h.</p>
            <a className="button primary" href="https://www.unifecaf.com.br/contato" target="_blank" rel="noreferrer">
              Acessar site oficial
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
