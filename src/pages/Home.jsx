import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-title',
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
        }
      )

      gsap.fromTo(
        '.scroll-item',
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.home-info',
            start: 'top 75%',
          },
        }
      )

      gsap.fromTo(
        '.area-item',
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.home-areas',
            start: 'top 75%',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section className="home-hero">
        <video autoPlay muted loop playsInline className="hero-bg-media">
          <source src="/home/video10.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <div className="hero-text gsap-title">
            <p className="label">Curso Superior de Tecnologia</p>

            <h1>Análise e Desenvolvimento de Sistemas</h1>

            <p>
              O curso de ADS prepara o aluno para criar sistemas, sites,
              aplicativos e soluções digitais. É uma área ligada à programação,
              banco de dados, lógica e análise de problemas.
            </p>

            <div className="hero-buttons">
              <Link to="/sobre" className="button primary">
                Conhecer o curso
              </Link>

              <Link to="/disciplinas" className="button outline">
                Ver disciplinas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-info">
        <div className="container">
          <div className="section-title scroll-item">
 

            <h2>Um curso para quem gosta de tecnologia</h2>

            <p>
              A proposta do curso é formar profissionais capazes de entender
              problemas e criar soluções usando tecnologia. Durante a formação,
              o aluno tem contato com programação, banco de dados, sistemas e
              desenvolvimento web.
            </p>
          </div>

          <div className="simple-grid">
            <article className="simple-card scroll-item">
              <h2>O que é ADS?</h2>

              <p>
                ADS é um curso voltado para o desenvolvimento de sistemas. O
                aluno aprende a transformar uma ideia ou necessidade em uma
                aplicação funcional.
              </p>
            </article>

            <article className="simple-card scroll-item">
              <h2>Por que estudar?</h2>

              <p>
                A tecnologia está presente em empresas de vários setores. Por
                isso, o curso pode abrir caminho para trabalhar com programação,
                dados, suporte, sistemas e análise.
              </p>
            </article>

            <article className="simple-card scroll-item">
              <h2>Perfil do aluno</h2>

              <p>
                O curso combina com quem gosta de resolver problemas, aprender
                ferramentas novas e criar soluções usando lógica e tecnologia.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="home-areas">
        <div className="container">
          <div className="section-title area-item">
    

            <h2>Onde o profissional de ADS pode trabalhar</h2>

            <p>
              Depois de formado, o profissional pode atuar em diferentes áreas
              da tecnologia, dependendo do caminho que mais combina com seu
              perfil.
            </p>
          </div>

          <div className="areas-grid">
            <article className="area-box area-item">
              <span>01</span>

              <h3>Desenvolvimento Web</h3>

              <p>
                Criação de sites, sistemas online, páginas institucionais e
                aplicações para empresas.
              </p>
            </article>

            <article className="area-box area-item">
              <span>02</span>

              <h3>Banco de Dados</h3>

              <p>
                Organização, consulta e manutenção de informações usadas em
                sistemas e relatórios.
              </p>
            </article>

            <article className="area-box area-item">
              <span>03</span>

              <h3>Análise de Sistemas</h3>

              <p>
                Levantamento de necessidades, entendimento dos processos e apoio
                na criação de soluções.
              </p>
            </article>

            <article className="area-box area-item">
              <span>04</span>

              <h3>Suporte e Tecnologia</h3>

              <p>
                Atendimento técnico, manutenção de sistemas e apoio aos usuários
                dentro das empresas.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}