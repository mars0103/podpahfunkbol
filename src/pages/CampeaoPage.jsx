import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import TrophyScene from '../components/TrophyScene'
import { PLAYERS } from '../data/elenco'
import crest from '../assets/vetorescudo.png'
import kingsCupLogo from '../assets/hero2/kingscup-logo.png'
import dinoComemorando from '../assets/hero2/dino-comemorando.png'
import '../styles/campeao.css'

const JOURNEY = [
  { stage: 'Quartas de final', rival: 'Desimpain', score: '9 × 4', note: 'Atual campeão do split anterior fica pelo caminho.' },
  { stage: 'Semifinal', rival: 'Furia FC', score: '8 × 2', note: 'LC Paredão defende pênalti do Neymar.' },
  { stage: 'Final', rival: 'Dendele FC', score: '2 × 2', note: 'Nos pênaltis, 3 a 1. Taça no bolso.', pens: true },
]

const STATS = [
  { value: '30/11', label: 'Dia do título' },
  { value: '3', label: 'Mata-matas vencidos' },
  { value: '19', label: 'Gols em 3 jogos' },
  { value: '1ª', label: 'Taça da história' },
]

export default function CampeaoPage() {
  const wrapRef = useRef(null)

  useEffect(() => {
    const els = wrapRef.current?.querySelectorAll('[data-reveal]') ?? []
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.2 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const squad = PLAYERS.filter((p) => p.photo && p.name !== '???')

  return (
    <main className="camp" ref={wrapRef}>
      <div className="camp-sticky">
        <TrophyScene wrapRef={wrapRef} />
        <div className="camp-vignette" aria-hidden="true" />
      </div>

      <section className="camp-section camp-hero">
        <img className="camp-hero-logo" src={kingsCupLogo} alt="Kings Cup Brazil" />
        <p className="camp-kicker">KINGS CUP BRASIL 2026</p>
        <h1 className="camp-title">
          <span>CAMPEÕES</span>
        </h1>
        <p className="camp-sub">
          O Podpah Funkbol Clube é o rei da Kings Cup. Primeira taça, primeira final, direto
          pro topo.
        </p>
        <span className="camp-scroll" aria-hidden="true">
          role pra ver a história ↓
        </span>
      </section>

      <section className="camp-section camp-split camp-split-right">
        <div className="camp-card" data-reveal>
          <p className="camp-kicker">A FINAL</p>
          <h2 className="camp-h2">2 × 2 E TAÇA NOS PÊNALTIS</h2>
          <p className="camp-text">
            Segunda-feira, 30 de novembro, Trident Arena, em Guarulhos. Contra o Dendele a
            decisão foi pra disputa de pênaltis e o Funkbol venceu por 3 a 1. O goleiro Luiz
            Carlos Firmino, o LC Paredão, pegou três cobranças.
          </p>
          <div className="camp-score">
            <img src={crest} alt="Podpah Funkbol" />
            <strong>2<small>(3)</small></strong>
            <span>×</span>
            <strong>2<small>(1)</small></strong>
            <b>DENDELE</b>
          </div>
        </div>
      </section>

      <section className="camp-section camp-split camp-split-left">
        <div className="camp-card" data-reveal>
          <p className="camp-kicker">O CAMINHO</p>
          <h2 className="camp-h2">TRÊS MATA-MATAS, TRÊS VITÓRIAS</h2>
          <ol className="camp-journey">
            {JOURNEY.map((j) => (
              <li key={j.stage}>
                <span className="camp-journey-stage">{j.stage}</span>
                <span className="camp-journey-rival">Podpah × {j.rival}</span>
                <strong className="camp-journey-score">{j.score}</strong>
                <em>{j.note}</em>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="camp-section camp-split camp-split-right">
        <div className="camp-card" data-reveal>
          <p className="camp-kicker">PRÓXIMO PASSO</p>
          <h2 className="camp-h2">VAGA NO MUNDIAL DE CLUBES</h2>
          <p className="camp-text">
            Com o título, o Funkbol garante lugar no próximo Mundial de Clubes da Kings League,
            ao lado do G3X FC, atual campeão mundial.
          </p>
          <div className="camp-stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="camp-section camp-squad">
        <div className="camp-squad-head" data-reveal>
          <p className="camp-kicker">QUEM LEVANTOU A TAÇA</p>
          <h2 className="camp-h2">O ELENCO CAMPEÃO</h2>
        </div>
        <ul className="camp-squad-list">
          {squad.map((p) => (
            <li key={p.id} data-reveal>
              <img src={p.photo} alt={p.name} loading="lazy" />
              <span>{p.name}</span>
              <small>{p.position}</small>
            </li>
          ))}
        </ul>
      </section>

      <section className="camp-section camp-end">
        <img className="camp-dino" src={dinoComemorando} alt="" aria-hidden="true" />
        <h2 className="camp-title camp-title-sm">
          <span>É CAMPEÃO!</span>
        </h2>
        <p className="camp-sub">Valeu, Nação Funkbol. Essa taça é nossa.</p>
        <div className="camp-cta">
          <Link to="/elenco">Ver o elenco</Link>
          <Link to="/jogo" className="is-alt">
            Jogar o PodpahChallenge
          </Link>
        </div>
        <p className="camp-source">
          Fontes: Itatiaia, Agora Litoral e BS9. Troféu ilustrativo em 3D.
        </p>
      </section>
    </main>
  )
}
