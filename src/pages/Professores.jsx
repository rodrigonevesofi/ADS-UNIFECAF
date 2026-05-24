import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHeader from '../components/PageHeader'

gsap.registerPlugin(ScrollTrigger)

export default function Professores() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.professor-item',
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.professor-grid',
            start: 'top 75%',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      <PageHeader
        title="Professores"
        text="Conheça alguns professores que fazem parte do curso de Análise e Desenvolvimento de Sistemas."
      />

      <section className="content-section">
        <div className="container professor-grid">

          <article className="professor-card professor-item">
            <img
              src="/home/barbara.jpeg"
              alt="Professora Barbara Leão"
            />

            <h2>Barbara Leão</h2>

            <strong>Banco de Dados</strong>

            <p>
              Professora da área de dados, com foco em organização de
              informações, consultas e estruturação de banco de dados.
            </p>
          </article>

                    <article className="professor-card professor-item">
            <img
              src="/home/rodrigo.jpeg"
              alt="Professor Rodrigo Vieira"
            />

            <h2>Rodrigo Vieira</h2>

            <strong>Desenvolvedor Full-Stack</strong>

            <p>
              Professor ligado à área de desenvolvimento de sistemas e criação de aplicações web. 
              Trabalha conceitos de programação e construção de projetos. E possui 43 de bíceps...
            </p>
          </article>

          <article className="professor-card professor-item">
            <img
              src="/home/lara.jpeg"
              alt="Professora Nicole Lara"
            />

            <h2>Nicole Lara</h2>

            <strong>Desenvolvedora Front-end</strong>

            <p>
             Professora da área front-end, com assuntos voltados para design e implementação de interfaces de usuário,
              planejamento e etapas de desenvolvimento de sistemas.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}