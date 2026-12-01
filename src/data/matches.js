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
    date: '30 DE NOVEMBRO',
    home: { name: 'PODPAH FUNKBOL', crest },
    away: { name: 'FURIA FC', crest: furia },
    homeScore: 8,
    awayScore: 2,
    played: true,
    highlight: false,
  },
  {
    id: 'm3',
    competition: 'KINGS CUP · FINAL (3 × 1 NOS PÊNALTIS)',
    date: '30 DE NOVEMBRO',
    home: { name: 'PODPAH FUNKBOL', crest },
    away: { name: 'DENDELE FC', crest: furia },
    homeScore: 2,
    awayScore: 2,
    played: true,
    highlight: true,
  },
]

export const HIGHLIGHT_MATCH = MATCHES.find((m) => m.highlight) ?? MATCHES[0]
