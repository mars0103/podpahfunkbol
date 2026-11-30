import crest from '../assets/vetorescudo.png'
import desimpain from '../assets/desimpain.png'
import furia from '../assets/escudo cinza.svg'

// Kings Cup — fonte: BS9 (24/11/2026). Semifinais e final em 30/11/2026.
export const MATCHES = [
  {
    id: 'm1',
    competition: 'KINGS CUP · QUARTAS',
    date: '24 DE NOVEMBRO',
    home: { name: 'PODPAH FUNKBOL', crest },
    away: { name: 'DESIMPAIN', crest: desimpain },
    homeScore: 9,
    awayScore: 4,
    played: true,
    highlight: false,
  },
  {
    id: 'm2',
    competition: 'KINGS CUP · SEMIFINAL',
    date: '30 DE NOVEMBRO · 18H',
    home: { name: 'PODPAH FUNKBOL', crest },
    away: { name: 'FURIA FC', crest: furia },
    homeScore: null,
    awayScore: null,
    played: false,
    highlight: true,
  },
]

export const HIGHLIGHT_MATCH = MATCHES.find((m) => m.highlight) ?? MATCHES[0]
