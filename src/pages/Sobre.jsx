import PageHeader from '../components/PageHeader.jsx'

export default function Sobre() {
  return (
    <>
      <PageHeader
        title="Sobre o curso"
        text="Algumas informações básicas sobre o curso de Análise e Desenvolvimento de Sistemas."
      />

      <section className="content-section">
        <div className="container content-box">
          <div className="text-block">
            <h2>Objetivo do curso</h2>
            <p>
              O objetivo do curso é formar profissionais capazes de analisar, projetar,
              desenvolver e manter sistemas. Durante a formação, o aluno tem contato com
              programação, banco de dados, engenharia de software e tecnologias web.
            </p>
          </div>

          <div className="text-block">
            <h2>Duração</h2>
            <p>
              O curso de ADS é uma graduação tecnológica. Normalmente possui duração menor
              que um bacharelado, pois é mais direcionado para a prática profissional.
            </p>
          </div>

          <div className="text-block">
            <h2>Áreas de atuação</h2>
            <ul className="list">
              <li>Desenvolvimento web e mobile</li>
              <li>Banco de dados</li>
              <li>Análise de sistemas</li>
              <li>Suporte e implantação de sistemas</li>
              <li>Qualidade e testes de software</li>
            </ul>
          </div>

          <div className="text-block">
            <h2>Perfil profissional</h2>
            <p>
              O profissional de ADS precisa gostar de tecnologia, ter raciocínio lógico,
              saber resolver problemas e buscar aprendizado constante, pois a área muda
              bastante com o tempo.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
