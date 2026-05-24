import PageHeader from '../components/PageHeader.jsx'

const disciplinas = [
  {
    nome: 'Programação Web',
    texto: 'Estudo de páginas e sistemas para internet, usando HTML, CSS, JavaScript e frameworks.'
  },
  {
    nome: 'Banco de Dados',
    texto: 'Aprendizado sobre criação, organização e consulta de dados em sistemas.'
  },
  {
    nome: 'Engenharia de Software',
    texto: 'Disciplina que mostra formas de planejar, documentar e desenvolver sistemas com mais organização.'
  },
  {
    nome: 'Lógica de Programação',
    texto: 'Base para entender algoritmos, estruturas de decisão, repetição e resolução de problemas.'
  }
]

export default function Disciplinas() {
  return (
    <>
      <PageHeader
        title="Disciplinas"
        text="Exemplos de matérias que fazem parte da formação em ADS."
      />

      <section className="content-section">
        <div className="container cards-list">
          {disciplinas.map((disciplina) => (
            <article className="simple-card" key={disciplina.nome}>
              <h2>{disciplina.nome}</h2>
              <p>{disciplina.texto}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
