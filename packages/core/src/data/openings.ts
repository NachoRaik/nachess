import type { NamedPositionDef, OpeningDef } from '../types';

/**
 * Generic names for very common early positions. They are used by the
 * explorer when the position is not (yet) inside a specific opening.
 */
export const COMMON_POSITIONS: NamedPositionDef[] = [
  { moves: 'e4', name: { en: "King's Pawn Opening", es: 'Apertura de Peón de Rey' } },
  { moves: 'e4 e5', name: { en: 'Open Game', es: 'Juego Abierto' } },
  { moves: 'e4 e5 Nf3', name: { en: "King's Knight Opening", es: 'Apertura del Caballo de Rey' } },
  { moves: 'e4 e5 Nf3 Nc6', name: { en: "King's Knight Opening: Normal Variation", es: 'Apertura del Caballo de Rey: Variante Normal' } },
  { moves: 'd4', name: { en: "Queen's Pawn Opening", es: 'Apertura de Peón de Dama' } },
  { moves: 'd4 d5', name: { en: 'Closed Game', es: 'Juego Cerrado' } },
  { moves: 'd4 Nf6', name: { en: 'Indian Defense', es: 'Defensa India' } },
  { moves: 'd4 Nf6 c4', name: { en: 'Indian Defense', es: 'Defensa India' } },
  { moves: 'd4 Nf6 c4 e6', name: { en: 'Indian Defense: East Indian', es: 'Defensa India: Sistema con ...e6' } },
  { moves: 'Nf3', name: { en: 'Zukertort Opening', es: 'Apertura Zukertort' } },
];

export const OPENINGS: OpeningDef[] = [
  // ───────────────────────────── 1.e4 e5 ─────────────────────────────
  {
    id: 'italian',
    name: { en: 'Italian Game', es: 'Apertura Italiana' },
    eco: 'C50',
    side: 'white',
    group: 'e4',
    roots: ['e4 e5 Nf3 Nc6 Bc4'],
    description: {
      en: 'One of the oldest openings. White develops the bishop to c4, eyeing the weak f7 square, and aims for quick development and central control.',
      es: 'Una de las aperturas más antiguas. Las blancas desarrollan el alfil a c4 apuntando a la débil casilla f7 y buscan un desarrollo rápido y control del centro.',
    },
    lines: [
      {
        id: 'italian.giuoco-piano',
        name: { en: 'Giuoco Piano', es: 'Giuoco Piano' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 | c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5',
        idea: {
          en: 'White builds a big pawn center with c3 and d4; Black strikes back with ...d5.',
          es: 'Las blancas construyen un gran centro con c3 y d4; las negras contraatacan con ...d5.',
        },
      },
      {
        id: 'italian.pianissimo',
        name: { en: 'Giuoco Pianissimo', es: 'Giuoco Pianissimo' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 | d6 O-O O-O',
        idea: {
          en: 'A slow, maneuvering setup with d3: White keeps tension and plays for a long middlegame.',
          es: 'Un esquema lento y de maniobras con d3: las blancas mantienen la tensión y juegan un medio juego largo.',
        },
      },
      {
        id: 'italian.evans-gambit',
        name: { en: 'Evans Gambit', es: 'Gambito Evans' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 | Bxb4 c3 Ba5 d4 exd4 O-O',
        idea: {
          en: 'White sacrifices the b-pawn to gain time for c3 and d4 and a fast attack.',
          es: 'Las blancas sacrifican el peón b para ganar tiempos con c3 y d4 y atacar rápido.',
        },
      },
      {
        id: 'italian.two-knights',
        name: { en: 'Two Knights Defense', es: 'Defensa de los Dos Caballos' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 | Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5',
        idea: {
          en: 'Black counterattacks e4 instead of protecting f7. After Ng5, Black gives a pawn for activity with ...Na5.',
          es: 'Las negras contraatacan e4 en lugar de defender f7. Tras Cg5, entregan un peón a cambio de actividad con ...Ca5.',
        },
      },
      {
        id: 'italian.fried-liver',
        name: { en: 'Fried Liver Attack', es: 'Ataque Fegatello' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 | Kxf7 Qf3+ Ke6 Nc3',
        idea: {
          en: 'If Black recaptures 5...Nxd5, White sacrifices a knight on f7 to drag the king into the center.',
          es: 'Si las negras recapturan 5...Cxd5, las blancas sacrifican un caballo en f7 para llevar al rey al centro.',
        },
      },
      {
        id: 'italian.hungarian',
        name: { en: 'Hungarian Defense', es: 'Defensa Húngara' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Be7 | d4 d6',
        idea: {
          en: 'Black avoids sharp lines with the modest ...Be7, accepting a slightly passive but solid position.',
          es: 'Las negras evitan las líneas agudas con el modesto ...Ae7, aceptando una posición algo pasiva pero sólida.',
        },
      },
      {
        id: 'italian.two-knights-d3',
        name: { en: 'Two Knights, Modern (4.d3)', es: 'Dos Caballos, Moderna (4.d3)' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 | Be7 O-O O-O Re1 d6',
        idea: {
          en: 'White protects e4 calmly and keeps a slow Italian structure.',
          es: 'Las blancas protegen e4 con calma y mantienen una estructura italiana lenta.',
        },
      },
      {
        id: 'italian.traxler',
        name: { en: 'Traxler Counterattack', es: 'Contraataque Traxler' },
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 | Nxf7 Bxf2+ Kxf2 Nxe4+',
        idea: {
          en: 'Black ignores the threat on f7 and counterattacks f2: wild complications.',
          es: 'Las negras ignoran la amenaza en f7 y contraatacan f2: complicaciones salvajes.',
        },
      },
    ],
  },
  {
    id: 'ruy-lopez',
    name: { en: 'Ruy Lopez', es: 'Apertura Española' },
    eco: 'C60',
    side: 'white',
    group: 'e4',
    roots: ['e4 e5 Nf3 Nc6 Bb5'],
    description: {
      en: 'Also called the Spanish Game. White pressures the knight that defends e5, building long-term pressure on Black’s center.',
      es: 'También llamada Ruy López. Las blancas presionan al caballo que defiende e5, generando presión duradera sobre el centro negro.',
    },
    named: [
      { moves: 'e4 e5 Nf3 Nc6 Bb5 a6', name: { en: 'Morphy Defense', es: 'Defensa Morphy' } },
    ],
    lines: [
      {
        id: 'ruy-lopez.closed',
        name: { en: 'Closed Variation', es: 'Variante Cerrada' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 | Re1 b5 Bb3 d6 c3 O-O h3',
        idea: {
          en: 'The main line: both sides complete development and maneuver; White prepares d4 after h3.',
          es: 'La línea principal: ambos completan el desarrollo y maniobran; las blancas preparan d4 tras h3.',
        },
      },
      {
        id: 'ruy-lopez.marshall',
        name: { en: 'Marshall Attack', es: 'Ataque Marshall' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 | exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3',
        idea: {
          en: 'Black sacrifices a pawn with ...d5 for a dangerous kingside attack.',
          es: 'Las negras sacrifican un peón con ...d5 a cambio de un peligroso ataque en el flanco de rey.',
        },
      },
      {
        id: 'ruy-lopez.open',
        name: { en: 'Open Variation', es: 'Variante Abierta' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 | d4 b5 Bb3 d5 dxe5 Be6',
        idea: {
          en: 'Black grabs the e4 pawn and gets active piece play in exchange for a looser structure.',
          es: 'Las negras toman el peón de e4 y obtienen juego activo de piezas a cambio de una estructura más débil.',
        },
      },
      {
        id: 'ruy-lopez.berlin',
        name: { en: 'Berlin Defense', es: 'Defensa Berlinesa' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 | O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
        idea: {
          en: 'The “Berlin Wall”: an early queen trade leading to a solid endgame-like middlegame.',
          es: 'El “Muro de Berlín”: un cambio temprano de damas que lleva a un medio juego sólido, casi un final.',
        },
      },
      {
        id: 'ruy-lopez.exchange',
        name: { en: 'Exchange Variation', es: 'Variante del Cambio' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 | dxc6 O-O f6 d4',
        idea: {
          en: 'White gives up the bishop pair to damage Black’s pawn structure, aiming for a favorable endgame.',
          es: 'Las blancas ceden la pareja de alfiles para dañar la estructura negra y buscar un final favorable.',
        },
      },
      {
        id: 'ruy-lopez.breyer',
        name: { en: 'Closed, Breyer Defense', es: 'Cerrada, Defensa Breyer' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 | d4 Nbd7 Nbd2 Bb7',
        idea: {
          en: 'Black reroutes the knight to d7 to support e5 and free the c-pawn.',
          es: 'Las negras reubican el caballo en d7 para sostener e5 y liberar el peón c.',
        },
      },
      {
        id: 'ruy-lopez.chigorin',
        name: { en: 'Closed, Chigorin Defense', es: 'Cerrada, Defensa Chigorin' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 | Bc2 c5 d4 Qc7 Nbd2',
        idea: {
          en: 'Black chases the bishop with ...Na5 and gains queenside space with ...c5.',
          es: 'Las negras persiguen al alfil con ...Ca5 y ganan espacio en el flanco de dama con ...c5.',
        },
      },
      {
        id: 'ruy-lopez.zaitsev',
        name: { en: 'Closed, Zaitsev Variation', es: 'Cerrada, Variante Zaitsev' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Bb7 | d4 Re8 Nbd2 Bf8 a4',
        idea: {
          en: 'Black pressures e4 with ...Bb7 and ...Re8. A favorite of Karpov.',
          es: 'Las negras presionan e4 con ...Ab7 y ...Te8. Una favorita de Kárpov.',
        },
      },
      {
        id: 'ruy-lopez.anti-berlin',
        name: { en: 'Berlin, Anti-Berlin (4.d3)', es: 'Berlinesa, Anti-Berlinesa (4.d3)' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 | Bc5 c3 O-O O-O d6',
        idea: {
          en: 'White avoids the Berlin endgame by protecting e4 with d3.',
          es: 'Las blancas evitan el final de la Berlinesa protegiendo e4 con d3.',
        },
      },
      {
        id: 'ruy-lopez.schliemann',
        name: { en: 'Schliemann Defense', es: 'Defensa Schliemann' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 f5 | Nc3 fxe4 Nxe4 d5',
        idea: {
          en: 'An aggressive gambit: Black strikes at e4 with ...f5.',
          es: 'Un gambito agresivo: las negras atacan e4 con ...f5.',
        },
      },
      {
        id: 'ruy-lopez.steinitz',
        name: { en: 'Steinitz Defense', es: 'Defensa Steinitz' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 d6 | d4 Bd7 Nc3 Nf6 O-O Be7',
        idea: {
          en: 'Black holds e5 firmly with ...d6, accepting a cramped position.',
          es: 'Las negras sostienen e5 con ...d6, aceptando una posición apretada.',
        },
      },
      {
        id: 'ruy-lopez.classical',
        name: { en: 'Classical Defense', es: 'Defensa Clásica' },
        moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5 | c3 Nf6 O-O O-O d4 Bb6',
        idea: {
          en: 'Black develops the bishop actively to c5, eyeing f2.',
          es: 'Las negras desarrollan el alfil activamente a c5, apuntando a f2.',
        },
      },
    ],
  },
  {
    id: 'scotch',
    name: { en: 'Scotch Game', es: 'Apertura Escocesa' },
    eco: 'C45',
    side: 'white',
    group: 'e4',
    roots: ['e4 e5 Nf3 Nc6 d4'],
    description: {
      en: 'White opens the center immediately with d4, gaining space and free piece play.',
      es: 'Las blancas abren el centro de inmediato con d4, ganando espacio y libertad para sus piezas.',
    },
    named: [
      { moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6', name: { en: 'Schmidt Variation', es: 'Variante Schmidt' } },
    ],
    lines: [
      {
        id: 'scotch.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 | Be3 Qf6 c3 Nge7',
        idea: {
          en: 'Black develops the bishop with tempo on the d4 knight and builds pressure along the long diagonal.',
          es: 'Las negras desarrollan el alfil atacando al caballo de d4 y presionan en la diagonal.',
        },
      },
      {
        id: 'scotch.mieses',
        name: { en: 'Mieses Variation', es: 'Variante Mieses' },
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 | Qe7 Qe2 Nd5 c4',
        idea: {
          en: 'White kicks the knight with e5 and gains space; Black pins the e-pawn with ...Qe7.',
          es: 'Las blancas expulsan al caballo con e5 y ganan espacio; las negras clavan el peón con ...De7.',
        },
      },
      {
        id: 'scotch.gambit',
        name: { en: 'Scotch Gambit', es: 'Gambito Escocés' },
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 | Nf6 e5 d5 Bb5 Ne4',
        idea: {
          en: 'Instead of recapturing, White develops and plays for rapid attack.',
          es: 'En lugar de recapturar, las blancas desarrollan y buscan un ataque rápido.',
        },
      },
      {
        id: 'scotch.steinitz',
        name: { en: 'Steinitz Variation (4...Qh4)', es: 'Variante Steinitz (4...Dh4)' },
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 | Nc3 Bb4 Be2',
        idea: {
          en: 'Black attacks e4 at once with the queen; White must defend accurately.',
          es: 'Las negras atacan e4 de inmediato con la dama; las blancas deben defender con precisión.',
        },
      },
      {
        id: 'scotch.goring',
        name: { en: 'Göring Gambit', es: 'Gambito Göring' },
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3 | dxc3 Nxc3 Bb4 Bc4 d6',
        idea: {
          en: 'White offers a pawn with c3 for quick development, like a Danish Gambit.',
          es: 'Las blancas ofrecen un peón con c3 a cambio de desarrollo rápido, como en el Gambito Danés.',
        },
      },
    ],
  },
  {
    id: 'petrov',
    name: { en: "Petrov's Defense", es: 'Defensa Petrov' },
    eco: 'C42',
    side: 'black',
    group: 'e4',
    roots: ['e4 e5 Nf3 Nf6'],
    description: {
      en: 'Also called the Russian Game. Black counterattacks e4 symmetrically: a very solid, drawish weapon.',
      es: 'También llamada Defensa Rusa. Las negras contraatacan e4 de forma simétrica: un arma muy sólida.',
    },
    lines: [
      {
        id: 'petrov.classical',
        name: { en: 'Classical Attack', es: 'Ataque Clásico' },
        moves: 'e4 e5 Nf3 Nf6 Nxe5 | d6 Nf3 Nxe4 d4 d5 Bd3',
        idea: {
          en: 'Never play 3...Nxe4? at once: first kick the knight with ...d6, then take on e4.',
          es: 'Nunca juegues 3...Cxe4? de inmediato: primero expulsa al caballo con ...d6 y luego captura en e4.',
        },
      },
      {
        id: 'petrov.steinitz',
        name: { en: 'Steinitz Attack', es: 'Ataque Steinitz' },
        moves: 'e4 e5 Nf3 Nf6 d4 | Nxe4 Bd3 d5 Nxe5',
        idea: {
          en: 'White opens the center at once with 3.d4, leading to open, symmetrical positions.',
          es: 'Las blancas abren el centro con 3.d4, llevando a posiciones abiertas y simétricas.',
        },
      },
      {
        id: 'petrov.nimzowitsch',
        name: { en: 'Classical, Nimzowitsch Attack', es: 'Clásica, Ataque Nimzowitsch' },
        moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 | Nxc3 dxc3 Be7 Be3',
        idea: {
          en: 'White trades knights and castles long for a quick kingside initiative.',
          es: 'Las blancas cambian caballos y enrocan largo buscando iniciativa en el flanco de rey.',
        },
      },
      {
        id: 'petrov.stafford',
        name: { en: 'Stafford Gambit', es: 'Gambito Stafford' },
        moves: 'e4 e5 Nf3 Nf6 Nxe5 Nc6 | Nxc6 dxc6 d3 Bc5',
        idea: {
          en: 'A tricky gambit full of traps. Objectively dubious, but dangerous in fast games.',
          es: 'Un gambito tramposo lleno de celadas. Objetivamente dudoso, pero peligroso en partidas rápidas.',
        },
      },
    ],
  },
  {
    id: 'vienna',
    name: { en: 'Vienna Game', es: 'Partida Vienesa' },
    eco: 'C25',
    side: 'white',
    group: 'e4',
    roots: ['e4 e5 Nc3'],
    description: {
      en: 'White develops the queen’s knight first, keeping the option of a quick f4 thrust.',
      es: 'Las blancas desarrollan primero el caballo de dama, conservando la opción de un rápido avance f4.',
    },
    lines: [
      {
        id: 'vienna.gambit',
        name: { en: 'Vienna Gambit', es: 'Gambito Vienés' },
        moves: 'e4 e5 Nc3 Nf6 f4 | d5 fxe5 Nxe4 Nf3 Be7',
        idea: {
          en: 'A King’s Gambit with the knight already on c3. Black strikes back with ...d5.',
          es: 'Un Gambito de Rey con el caballo ya en c3. Las negras contraatacan con ...d5.',
        },
      },
      {
        id: 'vienna.frankenstein',
        name: { en: 'Frankenstein-Dracula Variation', es: 'Variante Frankenstein-Drácula' },
        moves: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 | Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6',
        idea: {
          en: 'Total chaos: White wins the a8 rook, Black gets a huge attack for it.',
          es: 'Caos total: las blancas ganan la torre de a8 y las negras obtienen un gran ataque a cambio.',
        },
      },
      {
        id: 'vienna.max-lange',
        name: { en: 'Max Lange Defense', es: 'Defensa Max Lange' },
        moves: 'e4 e5 Nc3 Nc6 | Bc4 Nf6 d3 Bc5 f4 d6 Nf3',
        idea: {
          en: 'A quiet, symmetrical development leading to Italian-like positions.',
          es: 'Un desarrollo tranquilo y simétrico que lleva a posiciones tipo Italiana.',
        },
      },
    ],
  },
  {
    id: 'four-knights',
    name: { en: 'Four Knights Game', es: 'Partida de los Cuatro Caballos' },
    eco: 'C47',
    side: 'white',
    group: 'e4',
    roots: ['e4 e5 Nf3 Nc6 Nc3 Nf6'],
    description: {
      en: 'Both sides develop their knights to the most natural squares. Solid, classical and easy to learn.',
      es: 'Ambos bandos desarrollan sus caballos a las casillas más naturales. Sólida, clásica y fácil de aprender.',
    },
    lines: [
      {
        id: 'four-knights.spanish',
        name: { en: 'Spanish Variation', es: 'Variante Española' },
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 | Bb4 O-O O-O d3 d6',
        idea: {
          en: 'A Ruy Lopez with knights on c3 and c6: symmetrical and strategic.',
          es: 'Una Española con caballos en c3 y c6: simétrica y estratégica.',
        },
      },
      {
        id: 'four-knights.scotch',
        name: { en: 'Scotch Four Knights', es: 'Cuatro Caballos Escocesa' },
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 | exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O Bg5 c6',
        idea: {
          en: 'White opens the center; Black gets a central pawn mass and active pieces.',
          es: 'Las blancas abren el centro; las negras obtienen una masa de peones central y piezas activas.',
        },
      },
      {
        id: 'four-knights.halloween',
        name: { en: 'Halloween Gambit', es: 'Gambito Halloween' },
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 | Nxe5 d4 Nc6 d5 Ne5 f4 Ng6 e5 Ng8',
        idea: {
          en: 'White sacrifices a knight to chase Black’s pieces with pawns. Risky but fun.',
          es: 'Las blancas sacrifican un caballo para perseguir las piezas negras con peones. Arriesgado pero divertido.',
        },
      },
    ],
  },
  {
    id: 'philidor',
    name: { en: 'Philidor Defense', es: 'Defensa Philidor' },
    eco: 'C41',
    side: 'black',
    group: 'e4',
    roots: ['e4 e5 Nf3 d6'],
    description: {
      en: 'Black defends e5 with ...d6: a solid but somewhat passive setup with ideas of ...exd4 or a compact ...Nbd7 structure.',
      es: 'Las negras defienden e5 con ...d6: un esquema sólido pero algo pasivo, con ideas de ...exd4 o una estructura compacta con ...Cbd7.',
    },
    lines: [
      {
        id: 'philidor.exchange',
        name: { en: 'Exchange Variation', es: 'Variante del Cambio' },
        moves: 'e4 e5 Nf3 d6 d4 exd4 | Nxd4 Nf6 Nc3 Be7',
        idea: {
          en: 'Black gives up the center for free development; play resembles a Pirc.',
          es: 'Las negras ceden el centro a cambio de desarrollo libre; el juego recuerda a la Pirc.',
        },
      },
      {
        id: 'philidor.hanham',
        name: { en: 'Hanham Variation', es: 'Variante Hanham' },
        moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 | Bc4 Be7 O-O O-O',
        idea: {
          en: 'Black keeps the pawn on e5 with a compact, resilient setup.',
          es: 'Las negras mantienen el peón en e5 con un esquema compacto y resistente.',
        },
      },
      {
        id: 'philidor.countergambit',
        name: { en: 'Philidor Countergambit', es: 'Contragambito Philidor' },
        moves: 'e4 e5 Nf3 d6 d4 f5 | dxe5 fxe4 Ng5 d5',
        idea: {
          en: 'Black strikes with ...f5 for sharp, double-edged play.',
          es: 'Las negras golpean con ...f5 buscando un juego agudo y de doble filo.',
        },
      },
    ],
  },
  {
    id: 'kings-gambit',
    name: { en: "King's Gambit", es: 'Gambito de Rey' },
    eco: 'C30',
    side: 'white',
    group: 'e4',
    roots: ['e4 e5 f4'],
    description: {
      en: 'A romantic opening: White sacrifices the f-pawn to open the f-file and dominate the center.',
      es: 'Una apertura romántica: las blancas sacrifican el peón f para abrir la columna f y dominar el centro.',
    },
    named: [
      { moves: 'e4 e5 f4 exf4', name: { en: 'Accepted', es: 'Aceptado' } },
    ],
    lines: [
      {
        id: 'kings-gambit.kieseritzky',
        name: { en: 'Kieseritzky Gambit', es: 'Gambito Kieseritzky' },
        moves: 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5',
        idea: {
          en: 'Black holds the extra pawn with ...g5; White undermines it with h4 and jumps into e5.',
          es: 'Las negras sostienen el peón con ...g5; las blancas lo socavan con h4 y saltan a e5.',
        },
      },
      {
        id: 'kings-gambit.declined',
        name: { en: 'Declined: Classical Defense', es: 'Rehusado: Defensa Clásica' },
        moves: 'e4 e5 f4 Bc5 | Nf3 d6 c3',
        idea: {
          en: 'Black declines with ...Bc5, stopping White from castling short easily.',
          es: 'Las negras rehúsan con ...Ac5, dificultando el enroque corto blanco.',
        },
      },
      {
        id: 'kings-gambit.falkenbeer',
        name: { en: 'Falkenbeer Countergambit', es: 'Contragambito Falkenbeer' },
        moves: 'e4 e5 f4 d5 | exd5 e4',
        idea: {
          en: 'Black answers the gambit with a counter-gambit, cramping White with a pawn on e4.',
          es: 'Las negras responden con un contragambito, cerrando el juego blanco con un peón en e4.',
        },
      },
      {
        id: 'kings-gambit.bishops',
        name: { en: 'Bishop’s Gambit', es: 'Gambito de Alfil' },
        moves: 'e4 e5 f4 exf4 Bc4 | Nf6 Nc3 c6',
        idea: {
          en: 'White develops the bishop first, allowing ...Qh4+ but gaining time.',
          es: 'Las blancas desarrollan primero el alfil, permitiendo ...Dh4+ pero ganando tiempo.',
        },
      },
      {
        id: 'kings-gambit.fischer',
        name: { en: 'Fischer Defense', es: 'Defensa Fischer' },
        moves: 'e4 e5 f4 exf4 Nf3 d6 | d4 g5 h4 g4 Ng1',
        idea: {
          en: 'Fischer’s “refutation”: ...d6 takes e5 away from the knight before ...g5.',
          es: 'La “refutación” de Fischer: ...d6 le quita e5 al caballo antes de ...g5.',
        },
      },
      {
        id: 'kings-gambit.modern',
        name: { en: 'Modern Defense (3...d5)', es: 'Defensa Moderna (3...d5)' },
        moves: 'e4 e5 f4 exf4 Nf3 d5 | exd5 Nf6',
        idea: {
          en: 'Black returns material to open lines and develop quickly.',
          es: 'Las negras devuelven material para abrir líneas y desarrollarse rápido.',
        },
      },
    ],
  },

  // ─────────────────────────── 1.e4 other ────────────────────────────
  {
    id: 'sicilian',
    name: { en: 'Sicilian Defense', es: 'Defensa Siciliana' },
    eco: 'B20',
    side: 'black',
    group: 'e4',
    roots: ['e4 c5'],
    description: {
      en: 'The most popular reply to 1.e4. Black fights for d4 from the side, creating unbalanced, double-edged positions.',
      es: 'La respuesta más popular a 1.e4. Las negras luchan por d4 desde el flanco, creando posiciones desequilibradas y de doble filo.',
    },
    named: [
      { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3', name: { en: 'Dragon, Yugoslav Attack', es: 'Dragón, Ataque Yugoslavo' } },
    ],
    lines: [
      {
        id: 'sicilian.najdorf',
        name: { en: 'Najdorf Variation', es: 'Variante Najdorf' },
        moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 | Bg5 e6 f4 Be7',
        idea: {
          en: 'The flexible 5...a6 controls b5 and prepares ...e5 or ...e6. A favorite of Fischer and Kasparov.',
          es: 'El flexible 5...a6 controla b5 y prepara ...e5 o ...e6. La favorita de Fischer y Kaspárov.',
        },
      },
      {
        id: 'sicilian.najdorf-english',
        name: { en: 'Najdorf, English Attack', es: 'Najdorf, Ataque Inglés' },
        moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 | e5 Nb3 Be6 f3',
        idea: {
          en: 'White plans f3, Qd2, castles long and storms the kingside with g4.',
          es: 'Las blancas planean f3, Dd2, enroque largo y avalancha de peones con g4.',
        },
      },
      {
        id: 'sicilian.dragon',
        name: { en: 'Dragon Variation', es: 'Variante del Dragón' },
        moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 | Be3 Bg7 f3 O-O Qd2 Nc6 Bc4',
        idea: {
          en: 'Black fianchettoes the bishop on the long diagonal. The Yugoslav Attack leads to opposite-side castling races.',
          es: 'Las negras fianchettan el alfil en la gran diagonal. El Ataque Yugoslavo lleva a carreras de ataques con enroques opuestos.',
        },
      },
      {
        id: 'sicilian.sveshnikov',
        name: { en: 'Sveshnikov Variation', es: 'Variante Sveshnikov' },
        moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 | Ndb5 d6 Bg5 a6 Na3 b5',
        idea: {
          en: 'Black accepts a hole on d5 in exchange for space and active pieces.',
          es: 'Las negras aceptan un agujero en d5 a cambio de espacio y piezas activas.',
        },
      },
      {
        id: 'sicilian.taimanov',
        name: { en: 'Taimanov Variation', es: 'Variante Taimanov' },
        moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 | Nc3 Qc7',
        idea: {
          en: 'A flexible setup with ...e6, ...Nc6 and ...Qc7, keeping many options open.',
          es: 'Un esquema flexible con ...e6, ...Cc6 y ...Dc7, que mantiene muchas opciones abiertas.',
        },
      },
      {
        id: 'sicilian.alapin',
        name: { en: 'Alapin Variation', es: 'Variante Alapin' },
        moves: 'e4 c5 c3 | Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6',
        idea: {
          en: 'White prepares d4 with c3 to build a classical center and avoid the Open Sicilian.',
          es: 'Las blancas preparan d4 con c3 para formar un centro clásico y evitar la Siciliana abierta.',
        },
      },
      {
        id: 'sicilian.closed',
        name: { en: 'Closed Sicilian', es: 'Siciliana Cerrada' },
        moves: 'e4 c5 Nc3 | Nc6 g3 g6 Bg2 Bg7 d3 d6',
        idea: {
          en: 'White avoids d4, fianchettoes and later plays for a kingside attack with f4.',
          es: 'Las blancas evitan d4, fianchettan y más tarde buscan ataque en el flanco de rey con f4.',
        },
      },
      {
        id: 'sicilian.smith-morra',
        name: { en: 'Smith-Morra Gambit', es: 'Gambito Smith-Morra' },
        moves: 'e4 c5 d4 cxd4 c3 | dxc3 Nxc3 Nc6 Nf3 d6 Bc4',
        idea: {
          en: 'White sacrifices a pawn for fast development and open lines.',
          es: 'Las blancas sacrifican un peón a cambio de desarrollo rápido y líneas abiertas.',
        },
      },
      {
        id: 'sicilian.scheveningen',
        name: { en: 'Scheveningen Variation', es: 'Variante Scheveningen' },
        moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 | Be2 Be7 O-O O-O f4 Nc6',
        idea: {
          en: 'A small but solid center (d6 + e6) that controls d5 and e5.',
          es: 'Un centro pequeño pero sólido (d6 + e6) que controla d5 y e5.',
        },
      },
      {
        id: 'sicilian.richter-rauzer',
        name: { en: 'Classical, Richter-Rauzer Attack', es: 'Clásica, Ataque Richter-Rauzer' },
        moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 | Bg5 e6 Qd2 Be7 O-O-O O-O',
        idea: {
          en: 'White pins the knight, castles long and plays for a kingside attack.',
          es: 'Las blancas clavan el caballo, enrocan largo y buscan ataque en el flanco de rey.',
        },
      },
      {
        id: 'sicilian.kan',
        name: { en: 'Kan Variation', es: 'Variante Kan' },
        moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 | Bd3 Nf6 O-O Qc7',
        idea: {
          en: 'A flexible hedgehog-like setup with ...a6 and ...e6.',
          es: 'Un esquema flexible tipo erizo con ...a6 y ...e6.',
        },
      },
      {
        id: 'sicilian.accelerated-dragon',
        name: { en: 'Accelerated Dragon', es: 'Dragón Acelerado' },
        moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 | Nc3 Bg7 Be3 Nf6 Bc4 O-O',
        idea: {
          en: 'Black fianchettoes before ...d6, keeping the option of ...d5 in one move.',
          es: 'Las negras fianchettan antes de ...d6, conservando la opción de ...d5 en un solo tiempo.',
        },
      },
      {
        id: 'sicilian.maroczy',
        name: { en: 'Accelerated Dragon, Maróczy Bind', es: 'Dragón Acelerado, Bind de Maróczy' },
        moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 | Nf6 Nc3 d6 Be2',
        idea: {
          en: 'White grips d5 with pawns on c4 and e4, restricting Black’s play.',
          es: 'Las blancas dominan d5 con peones en c4 y e4, limitando el juego negro.',
        },
      },
      {
        id: 'sicilian.rossolimo',
        name: { en: 'Rossolimo Variation', es: 'Variante Rossolimo' },
        moves: 'e4 c5 Nf3 Nc6 Bb5 | g6 O-O Bg7 Re1',
        idea: {
          en: 'White avoids the Open Sicilian and may double Black’s pawns with Bxc6.',
          es: 'Las blancas evitan la Siciliana abierta y pueden doblar los peones negros con Axc6.',
        },
      },
      {
        id: 'sicilian.moscow',
        name: { en: 'Moscow Variation', es: 'Variante Moscú' },
        moves: 'e4 c5 Nf3 d6 Bb5+ | Bd7 Bxd7+ Qxd7 c4',
        idea: {
          en: 'A positional anti-Sicilian: White trades bishops and grabs space with c4.',
          es: 'Una anti-Siciliana posicional: las blancas cambian alfiles y ganan espacio con c4.',
        },
      },
      {
        id: 'sicilian.grand-prix',
        name: { en: 'Grand Prix Attack', es: 'Ataque Grand Prix' },
        moves: 'e4 c5 Nc3 Nc6 f4 | g6 Nf3 Bg7 Bc4',
        idea: {
          en: 'White plays f4 early for a direct kingside attack.',
          es: 'Las blancas juegan f4 temprano para un ataque directo en el flanco de rey.',
        },
      },
    ],
  },
  {
    id: 'french',
    name: { en: 'French Defense', es: 'Defensa Francesa' },
    eco: 'C00',
    side: 'black',
    group: 'e4',
    roots: ['e4 e6'],
    description: {
      en: 'Black prepares ...d5 to challenge the center, accepting a passive light-squared bishop for a very solid structure.',
      es: 'Las negras preparan ...d5 para disputar el centro, aceptando un alfil de casillas blancas pasivo a cambio de una estructura muy sólida.',
    },
    lines: [
      {
        id: 'french.advance',
        name: { en: 'Advance Variation', es: 'Variante del Avance' },
        moves: 'e4 e6 d4 d5 e5 | c5 c3 Nc6 Nf3 Qb6',
        idea: {
          en: 'White gains space with e5; Black attacks the pawn chain at its base (d4).',
          es: 'Las blancas ganan espacio con e5; las negras atacan la base de la cadena de peones (d4).',
        },
      },
      {
        id: 'french.winawer',
        name: { en: 'Winawer Variation', es: 'Variante Winawer' },
        moves: 'e4 e6 d4 d5 Nc3 Bb4 | e5 c5 a3 Bxc3+ bxc3 Ne7',
        idea: {
          en: 'Black pins the c3 knight and is ready to give the bishop to double White’s pawns.',
          es: 'Las negras clavan el caballo de c3 y están dispuestas a cambiar el alfil para doblar los peones blancos.',
        },
      },
      {
        id: 'french.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'e4 e6 d4 d5 Nc3 Nf6 | Bg5 Be7 e5 Nfd7 Bxe7 Qxe7',
        idea: {
          en: 'Black develops naturally with ...Nf6; White pins and gains space with e5.',
          es: 'Las negras desarrollan con naturalidad con ...Cf6; las blancas clavan y ganan espacio con e5.',
        },
      },
      {
        id: 'french.tarrasch',
        name: { en: 'Tarrasch Variation', es: 'Variante Tarrasch' },
        moves: 'e4 e6 d4 d5 Nd2 | c5 exd5 exd5 Ngf3 Nc6',
        idea: {
          en: 'White avoids the Winawer pin with Nd2; Black often ends up with an isolated d-pawn.',
          es: 'Las blancas evitan la clavada Winawer con Cd2; las negras suelen quedar con un peón d aislado.',
        },
      },
      {
        id: 'french.exchange',
        name: { en: 'Exchange Variation', es: 'Variante del Cambio' },
        moves: 'e4 e6 d4 d5 exd5 | exd5 Bd3 Bd6',
        idea: {
          en: 'A symmetrical structure that frees Black’s light-squared bishop.',
          es: 'Una estructura simétrica que libera el alfil de casillas blancas de las negras.',
        },
      },
      {
        id: 'french.rubinstein',
        name: { en: 'Rubinstein Variation', es: 'Variante Rubinstein' },
        moves: 'e4 e6 d4 d5 Nc3 dxe4 | Nxe4 Nd7 Nf3 Ngf6',
        idea: {
          en: 'Black gives up the center with ...dxe4 for easy, solid development.',
          es: 'Las negras ceden el centro con ...dxe4 a cambio de un desarrollo fácil y sólido.',
        },
      },
      {
        id: 'french.steinitz',
        name: { en: 'Steinitz Variation', es: 'Variante Steinitz' },
        moves: 'e4 e6 d4 d5 Nc3 Nf6 e5 | Nfd7 f4 c5 Nf3 Nc6 Be3',
        idea: {
          en: 'White supports the e5 pawn with f4; Black attacks the chain with ...c5.',
          es: 'Las blancas sostienen e5 con f4; las negras atacan la cadena con ...c5.',
        },
      },
      {
        id: 'french.maccutcheon',
        name: { en: 'MacCutcheon Variation', es: 'Variante MacCutcheon' },
        moves: 'e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 | e5 h6 Bd2 Bxc3 bxc3 Ne4',
        idea: {
          en: 'Black answers the pin with a counter-pin, leading to sharp play.',
          es: 'Las negras responden a la clavada con otra clavada, llevando a un juego agudo.',
        },
      },
      {
        id: 'french.poisoned-pawn',
        name: { en: 'Winawer, Poisoned Pawn', es: 'Winawer, Peón Envenenado' },
        moves: 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 | Qc7 Qxg7 Rg8 Qxh7 cxd4',
        idea: {
          en: 'White grabs kingside pawns while Black destroys the center: very sharp.',
          es: 'Las blancas capturan peones del flanco de rey mientras las negras destruyen el centro: muy agudo.',
        },
      },
      {
        id: 'french.tarrasch-closed',
        name: { en: 'Tarrasch, Closed (3...Nf6)', es: 'Tarrasch, Cerrada (3...Cf6)' },
        moves: 'e4 e6 d4 d5 Nd2 Nf6 | e5 Nfd7 Bd3 c5 c3 Nc6 Ne2',
        idea: {
          en: 'White builds a strong pawn chain and develops behind it.',
          es: 'Las blancas forman una fuerte cadena de peones y desarrollan detrás de ella.',
        },
      },
    ],
  },
  {
    id: 'caro-kann',
    name: { en: 'Caro-Kann Defense', es: 'Defensa Caro-Kann' },
    eco: 'B10',
    side: 'black',
    group: 'e4',
    roots: ['e4 c6'],
    description: {
      en: 'Like the French, Black prepares ...d5, but keeps the light-squared bishop free. Solid and reliable.',
      es: 'Como en la Francesa, las negras preparan ...d5, pero mantienen libre el alfil de casillas blancas. Sólida y confiable.',
    },
    lines: [
      {
        id: 'caro-kann.advance',
        name: { en: 'Advance Variation', es: 'Variante del Avance' },
        moves: 'e4 c6 d4 d5 e5 | Bf5 Nf3 e6 Be2 c5',
        idea: {
          en: 'Black develops the bishop outside the pawn chain before playing ...e6 and ...c5.',
          es: 'Las negras sacan el alfil fuera de la cadena de peones antes de jugar ...e6 y ...c5.',
        },
      },
      {
        id: 'caro-kann.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 | Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7',
        idea: {
          en: 'Black develops the bishop with tempo on the e4 knight; White gains kingside space with h4-h5.',
          es: 'Las negras desarrollan el alfil atacando al caballo de e4; las blancas ganan espacio con h4-h5.',
        },
      },
      {
        id: 'caro-kann.exchange',
        name: { en: 'Exchange Variation', es: 'Variante del Cambio' },
        moves: 'e4 c6 d4 d5 exd5 | cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4',
        idea: {
          en: 'A Carlsbad-like structure where White aims for kingside play and Black for a minority attack.',
          es: 'Una estructura tipo Carlsbad: las blancas juegan en el flanco de rey y las negras con ataque de minorías.',
        },
      },
      {
        id: 'caro-kann.panov',
        name: { en: 'Panov-Botvinnik Attack', es: 'Ataque Panov-Botvinnik' },
        moves: 'e4 c6 d4 d5 exd5 cxd5 c4 | Nf6 Nc3 e6 Nf3 Be7',
        idea: {
          en: 'White plays c4, often reaching isolated queen’s pawn positions with active pieces.',
          es: 'Las blancas juegan c4, llegando a menudo a posiciones de peón de dama aislado con piezas activas.',
        },
      },
      {
        id: 'caro-kann.karpov',
        name: { en: 'Karpov Variation (4...Nd7)', es: 'Variante Kárpov (4...Cd7)' },
        moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 | Ng5 Ngf6 Bd3 e6 N1f3',
        idea: {
          en: 'Black prepares ...Ngf6 without allowing doubled pawns. Watch for sacrifices on e6.',
          es: 'Las negras preparan ...Cgf6 sin permitir peones doblados. Cuidado con los sacrificios en e6.',
        },
      },
      {
        id: 'caro-kann.bronstein-larsen',
        name: { en: 'Bronstein-Larsen Variation', es: 'Variante Bronstein-Larsen' },
        moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ gxf6 | c3 Bf5',
        idea: {
          en: 'Black accepts doubled pawns for an open g-file and active play.',
          es: 'Las negras aceptan peones doblados a cambio de la columna g abierta y juego activo.',
        },
      },
      {
        id: 'caro-kann.two-knights',
        name: { en: 'Two Knights Attack', es: 'Ataque de los Dos Caballos' },
        moves: 'e4 c6 Nc3 d5 Nf3 | Bg4 h3 Bxf3 Qxf3 e6',
        idea: {
          en: 'White develops knights first; Black usually trades the bishop for the f3 knight.',
          es: 'Las blancas desarrollan primero los caballos; las negras suelen cambiar el alfil por el caballo de f3.',
        },
      },
      {
        id: 'caro-kann.fantasy',
        name: { en: 'Fantasy Variation', es: 'Variante Fantasía' },
        moves: 'e4 c6 d4 d5 f3 | dxe4 fxe4 e5 Nf3 exd4 Bc4',
        idea: {
          en: 'White supports e4 with f3, aiming for a big center and open f-file.',
          es: 'Las blancas sostienen e4 con f3, buscando un gran centro y la columna f abierta.',
        },
      },
    ],
  },
  {
    id: 'scandinavian',
    name: { en: 'Scandinavian Defense', es: 'Defensa Escandinava' },
    eco: 'B01',
    side: 'black',
    group: 'e4',
    roots: ['e4 d5'],
    description: {
      en: 'Black immediately challenges e4. Simple to learn, with clear development plans.',
      es: 'Las negras desafían e4 de inmediato. Fácil de aprender, con planes de desarrollo claros.',
    },
    lines: [
      {
        id: 'scandinavian.main',
        name: { en: 'Main Line (2...Qxd5 3.Nc3 Qa5)', es: 'Línea principal (2...Dxd5 3.Cc3 Da5)' },
        moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 | d4 Nf6 Nf3 c6 Bc4 Bf5',
        idea: {
          en: 'The queen retreats to a5, pinning the knight; Black develops the bishop to f5 and plays ...c6.',
          es: 'La dama se retira a a5, clavando al caballo; las negras desarrollan el alfil a f5 y juegan ...c6.',
        },
      },
      {
        id: 'scandinavian.modern-qd6',
        name: { en: 'Modern Line (3...Qd6)', es: 'Línea moderna (3...Dd6)' },
        moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 | d4 Nf6 Nf3 a6',
        idea: {
          en: 'A more central queen on d6; ...a6 prevents Nb5 and prepares ...b5.',
          es: 'Una dama más central en d6; ...a6 impide Cb5 y prepara ...b5.',
        },
      },
      {
        id: 'scandinavian.nf6',
        name: { en: 'Modern Variation (2...Nf6)', es: 'Variante moderna (2...Cf6)' },
        moves: 'e4 d5 exd5 Nf6 | d4 Nxd5 Nf3 g6',
        idea: {
          en: 'Black recaptures with the knight instead of the queen, avoiding loss of tempo.',
          es: 'Las negras recapturan con el caballo en vez de la dama, evitando perder tiempos.',
        },
      },
      {
        id: 'scandinavian.qd8',
        name: { en: 'Classical Retreat (3...Qd8)', es: 'Retirada clásica (3...Dd8)' },
        moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 | d4 Nf6 Nf3',
        idea: {
          en: 'The safest square for the queen, at the cost of more passive play.',
          es: 'La casilla más segura para la dama, a cambio de un juego más pasivo.',
        },
      },
      {
        id: 'scandinavian.portuguese',
        name: { en: 'Portuguese Variation', es: 'Variante Portuguesa' },
        moves: 'e4 d5 exd5 Nf6 d4 Bg4 | f3 Bf5',
        idea: {
          en: 'Black develops the bishop aggressively, offering a pawn for activity.',
          es: 'Las negras desarrollan el alfil agresivamente, ofreciendo un peón a cambio de actividad.',
        },
      },
    ],
  },
  {
    id: 'alekhine',
    name: { en: 'Alekhine Defense', es: 'Defensa Alekhine' },
    eco: 'B02',
    side: 'black',
    group: 'e4',
    roots: ['e4 Nf6'],
    description: {
      en: 'A provocative defense: Black invites White’s pawns forward, then attacks the overextended center.',
      es: 'Una defensa provocativa: las negras invitan a los peones blancos a avanzar y luego atacan el centro sobreextendido.',
    },
    lines: [
      {
        id: 'alekhine.modern',
        name: { en: 'Modern Variation', es: 'Variante Moderna' },
        moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 | Bg4 Be2 e6 O-O Be7',
        idea: {
          en: 'White keeps a modest space advantage; Black pins the knight and develops.',
          es: 'Las blancas conservan una modesta ventaja de espacio; las negras clavan el caballo y desarrollan.',
        },
      },
      {
        id: 'alekhine.four-pawns',
        name: { en: 'Four Pawns Attack', es: 'Ataque de los Cuatro Peones' },
        moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 | dxe5 fxe5 Nc6 Be3 Bf5',
        idea: {
          en: 'White takes all the space; Black must break the center before it crushes.',
          es: 'Las blancas toman todo el espacio; las negras deben romper el centro antes de ser aplastadas.',
        },
      },
      {
        id: 'alekhine.exchange',
        name: { en: 'Exchange Variation', es: 'Variante del Cambio' },
        moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 | cxd6 Nc3 g6',
        idea: {
          en: 'White releases the tension; Black gets a solid structure and a fianchetto.',
          es: 'Las blancas liberan la tensión; las negras obtienen una estructura sólida y un fianchetto.',
        },
      },
    ],
  },
  {
    id: 'modern',
    name: { en: 'Modern Defense', es: 'Defensa Moderna' },
    eco: 'B06',
    side: 'black',
    group: 'e4',
    roots: ['e4 g6'],
    description: {
      en: 'Black fianchettoes immediately and delays ...Nf6, staying flexible against any white setup.',
      es: 'Las negras fianchettan de inmediato y retrasan ...Cf6, manteniéndose flexibles ante cualquier esquema blanco.',
    },
    lines: [
      {
        id: 'modern.main',
        name: { en: 'Main Line', es: 'Línea principal' },
        moves: 'e4 g6 d4 Bg7 Nc3 d6 | Be3 a6 Qd2 Nd7',
        idea: {
          en: 'Black prepares ...b5 and ...Bb7, attacking White’s center from the flank.',
          es: 'Las negras preparan ...b5 y ...Ab7, atacando el centro blanco desde el flanco.',
        },
      },
      {
        id: 'modern.pterodactyl',
        name: { en: 'Pterodactyl Defense', es: 'Defensa Pterodáctilo' },
        moves: 'e4 g6 d4 Bg7 Nf3 c5 | c3 Qa5',
        idea: {
          en: 'Black hits d4 with ...c5 and develops the queen to a5 early.',
          es: 'Las negras golpean d4 con ...c5 y sacan la dama a a5 temprano.',
        },
      },
    ],
  },
  {
    id: 'pirc',
    name: { en: 'Pirc Defense', es: 'Defensa Pirc' },
    eco: 'B07',
    side: 'black',
    group: 'e4',
    roots: ['e4 d6', 'e4 d6 d4 Nf6 Nc3 g6'],
    description: {
      en: 'A hypermodern defense: Black lets White build a center and then attacks it with pieces and pawn breaks.',
      es: 'Una defensa hipermoderna: las negras permiten que las blancas formen un centro y luego lo atacan con piezas y rupturas.',
    },
    lines: [
      {
        id: 'pirc.austrian',
        name: { en: 'Austrian Attack', es: 'Ataque Austríaco' },
        moves: 'e4 d6 d4 Nf6 Nc3 g6 f4 | Bg7 Nf3 O-O',
        idea: {
          en: 'White grabs maximum space with f4 and aims for e5 and a kingside attack.',
          es: 'Las blancas toman el máximo espacio con f4 y apuntan a e5 y a un ataque en el flanco de rey.',
        },
      },
      {
        id: 'pirc.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 | Bg7 Be2 O-O O-O',
        idea: {
          en: 'A calm setup: White develops naturally and keeps a small, stable advantage.',
          es: 'Un esquema tranquilo: las blancas desarrollan con naturalidad y conservan una pequeña ventaja estable.',
        },
      },
      {
        id: 'pirc.150-attack',
        name: { en: '150 Attack', es: 'Ataque 150' },
        moves: 'e4 d6 d4 Nf6 Nc3 g6 Be3 | Bg7 Qd2 c6 f3 b5',
        idea: {
          en: 'White plans Bh6 to trade the dark-squared bishops and attack with h4-h5.',
          es: 'Las blancas planean Ah6 para cambiar los alfiles de casillas negras y atacar con h4-h5.',
        },
      },
    ],
  },

  // ────────────────────────────── 1.d4 ───────────────────────────────
  {
    id: 'queens-gambit',
    name: { en: "Queen's Gambit", es: 'Gambito de Dama' },
    eco: 'D06',
    side: 'white',
    group: 'd4',
    roots: ['d4 d5 c4'],
    description: {
      en: 'White offers the c-pawn to deflect Black’s d5 pawn and dominate the center. Not a real gambit: the pawn is usually regained.',
      es: 'Las blancas ofrecen el peón c para desviar el peón d5 negro y dominar el centro. No es un gambito real: el peón suele recuperarse.',
    },
    named: [
      { moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5', name: { en: 'Semi-Slav, Meran Variation', es: 'Semieslava, Variante Merano' } },
    ],
    lines: [
      {
        id: 'queens-gambit.declined',
        name: { en: "Queen's Gambit Declined", es: 'Gambito de Dama Rehusado' },
        moves: 'd4 d5 c4 e6 | Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7',
        idea: {
          en: 'Black holds the d5 pawn with ...e6: solid, classical and very reliable.',
          es: 'Las negras sostienen el peón d5 con ...e6: sólido, clásico y muy confiable.',
        },
      },
      {
        id: 'queens-gambit.accepted',
        name: { en: "Queen's Gambit Accepted", es: 'Gambito de Dama Aceptado' },
        moves: 'd4 d5 c4 dxc4 | Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6',
        idea: {
          en: 'Black takes the pawn and gives up the center temporarily to hit back with ...c5.',
          es: 'Las negras toman el peón y ceden el centro temporalmente para contraatacar con ...c5.',
        },
      },
      {
        id: 'queens-gambit.slav',
        name: { en: 'Slav Defense', es: 'Defensa Eslava' },
        moves: 'd4 d5 c4 c6 | Nf3 Nf6 Nc3 dxc4 a4 Bf5',
        idea: {
          en: 'Black protects d5 with ...c6, keeping the light-squared bishop free to develop.',
          es: 'Las negras protegen d5 con ...c6, manteniendo libre el alfil de casillas blancas.',
        },
      },
      {
        id: 'queens-gambit.semi-slav',
        name: { en: 'Semi-Slav Defense', es: 'Defensa Semieslava' },
        moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 | e3 Nbd7 Bd3 dxc4 Bxc4 b5',
        idea: {
          en: 'A combination of Slav and QGD setups; the Meran leads to sharp queenside play.',
          es: 'Una combinación de esquemas Eslava y Rehusado; la Merano lleva a juego agudo en el flanco de dama.',
        },
      },
      {
        id: 'queens-gambit.albin',
        name: { en: 'Albin Countergambit', es: 'Contragambito Albin' },
        moves: 'd4 d5 c4 e5 | dxe5 d4 Nf3 Nc6 g3',
        idea: {
          en: 'Black sacrifices a pawn to plant a cramping pawn on d4. Watch out for the Lasker Trap!',
          es: 'Las negras sacrifican un peón para plantar un peón molesto en d4. ¡Cuidado con la trampa de Lasker!',
        },
      },
      {
        id: 'queens-gambit.qgd-exchange',
        name: { en: 'QGD, Exchange Variation', es: 'Rehusado, Variante del Cambio' },
        moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 | exd5 Bg5 c6 e3 Be7 Bd3',
        idea: {
          en: 'The Carlsbad structure: White often plans a minority attack with b4-b5.',
          es: 'La estructura Carlsbad: las blancas suelen planear un ataque de minorías con b4-b5.',
        },
      },
      {
        id: 'queens-gambit.tartakower',
        name: { en: 'QGD, Tartakower Defense', es: 'Rehusado, Defensa Tartakower' },
        moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6',
        idea: {
          en: 'Black fianchettoes the problem bishop on b7. Extremely solid.',
          es: 'Las negras fianchettan el alfil problemático en b7. Extremadamente sólida.',
        },
      },
      {
        id: 'queens-gambit.ragozin',
        name: { en: 'QGD, Ragozin Defense', es: 'Rehusado, Defensa Ragozin' },
        moves: 'd4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4',
        idea: {
          en: 'A Nimzo-Indian style pin inside the Queen’s Gambit.',
          es: 'Una clavada al estilo Nimzo-India dentro del Gambito de Dama.',
        },
      },
      {
        id: 'queens-gambit.tarrasch',
        name: { en: 'Tarrasch Defense', es: 'Defensa Tarrasch' },
        moves: 'd4 d5 c4 e6 Nc3 c5 | cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O',
        idea: {
          en: 'Black accepts an isolated d-pawn for free, active piece play.',
          es: 'Las negras aceptan un peón d aislado a cambio de juego libre y activo de piezas.',
        },
      },
      {
        id: 'queens-gambit.chigorin',
        name: { en: 'Chigorin Defense', es: 'Defensa Chigorin' },
        moves: 'd4 d5 c4 Nc6 | Nc3 dxc4 Nf3 Nf6',
        idea: {
          en: 'An unusual defense: Black develops pieces fast and gives up the center.',
          es: 'Una defensa poco habitual: las negras desarrollan rápido y ceden el centro.',
        },
      },
      {
        id: 'queens-gambit.slav-exchange',
        name: { en: 'Slav, Exchange Variation', es: 'Eslava, Variante del Cambio' },
        moves: 'd4 d5 c4 c6 cxd5 | cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5',
        idea: {
          en: 'A symmetrical, quiet structure where small advantages matter.',
          es: 'Una estructura simétrica y tranquila donde importan las pequeñas ventajas.',
        },
      },
      {
        id: 'queens-gambit.moscow',
        name: { en: 'Semi-Slav, Moscow Variation', es: 'Semieslava, Variante Moscú' },
        moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 | h6 Bxf6 Qxf6 e3 Nd7',
        idea: {
          en: 'Black gets the bishop pair; White gets a lead in development.',
          es: 'Las negras obtienen la pareja de alfiles; las blancas, ventaja de desarrollo.',
        },
      },
    ],
  },
  {
    id: 'london',
    name: { en: 'London System', es: 'Sistema Londres' },
    eco: 'D02',
    side: 'white',
    group: 'd4',
    roots: ['d4 d5 Bf4', 'd4 Nf6 Bf4', 'd4 d5 Nf3 Nf6 Bf4'],
    description: {
      en: 'A system opening: White sets up d4, Bf4, e3, Nf3 and c3 against almost anything. Easy to learn, low on theory.',
      es: 'Una apertura de sistema: las blancas forman d4, Af4, e3, Cf3 y c3 contra casi todo. Fácil de aprender y con poca teoría.',
    },
    lines: [
      {
        id: 'london.vs-d5',
        name: { en: 'Main Line vs ...d5', es: 'Línea principal contra ...d5' },
        moves: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O Bd3',
        idea: {
          en: 'The classic pyramid: pawns on c3-d4-e3, bishop outside the chain. Bg3 meets ...Bd6 without spoiling the structure.',
          es: 'La pirámide clásica: peones en c3-d4-e3 y el alfil fuera de la cadena. Ag3 responde a ...Ad6 sin dañar la estructura.',
        },
      },
      {
        id: 'london.vs-kid',
        name: { en: 'vs King’s Indian Setup', es: 'Contra esquema India de Rey' },
        moves: 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3',
        idea: {
          en: 'Against the fianchetto, White keeps it simple: h3 gives the bishop a retreat on h2.',
          es: 'Contra el fianchetto, las blancas lo mantienen simple: h3 da al alfil una retirada en h2.',
        },
      },
      {
        id: 'london.vs-c5',
        name: { en: 'vs ...c5 and ...Qb6', es: 'Contra ...c5 y ...Db6' },
        moves: 'd4 Nf6 Bf4 c5 | e3 Qb6 Nc3',
        idea: {
          en: 'Black hits b2 right away; Nc3 keeps development going and offers the b-pawn.',
          es: 'Las negras atacan b2 de inmediato; Cc3 sigue desarrollando y ofrece el peón b.',
        },
      },
      {
        id: 'london.jobava',
        name: { en: 'Jobava London', es: 'Londres Jobava' },
        moves: 'd4 d5 Nc3 Nf6 Bf4 | e6 Nb5 Na6 e3',
        idea: {
          en: 'An aggressive London with Nc3: White jumps to b5 eyeing c7.',
          es: 'Un Londres agresivo con Cc3: las blancas saltan a b5 apuntando a c7.',
        },
      },
    ],
  },
  {
    id: 'catalan',
    name: { en: 'Catalan Opening', es: 'Apertura Catalana' },
    eco: 'E01',
    side: 'white',
    group: 'd4',
    roots: ['d4 Nf6 c4 e6 g3'],
    description: {
      en: 'A Queen’s Gambit with a kingside fianchetto: the g2 bishop puts long-term pressure on the queenside.',
      es: 'Un Gambito de Dama con fianchetto de rey: el alfil de g2 presiona a largo plazo el flanco de dama.',
    },
    lines: [
      {
        id: 'catalan.open',
        name: { en: 'Open Catalan', es: 'Catalana Abierta' },
        moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 | Nf3 Be7 O-O O-O Qc2 a6 Qxc4 b5 Qc2 Bb7',
        idea: {
          en: 'Black grabs c4; White regains it and keeps pressure along the long diagonal.',
          es: 'Las negras toman c4; las blancas lo recuperan y mantienen la presión en la gran diagonal.',
        },
      },
      {
        id: 'catalan.closed',
        name: { en: 'Closed Catalan', es: 'Catalana Cerrada' },
        moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 | Nf3 O-O O-O c6 Qc2 Nbd7',
        idea: {
          en: 'Black keeps the center closed with ...c6 and prepares a slow ...b6 or ...dxc4.',
          es: 'Las negras mantienen el centro cerrado con ...c6 y preparan con calma ...b6 o ...dxc4.',
        },
      },
    ],
  },
  {
    id: 'trompowsky',
    name: { en: 'Trompowsky Attack', es: 'Ataque Trompowsky' },
    eco: 'A45',
    side: 'white',
    group: 'd4',
    roots: ['d4 Nf6 Bg5'],
    description: {
      en: 'White attacks the f6 knight on move two, avoiding mainstream Indian defenses.',
      es: 'Las blancas atacan el caballo de f6 en la segunda jugada, evitando las defensas indias principales.',
    },
    lines: [
      {
        id: 'trompowsky.ne4',
        name: { en: '2...Ne4 Main Line', es: 'Línea principal 2...Ce4' },
        moves: 'd4 Nf6 Bg5 Ne4 | Bf4 c5 f3 Qa5+ c3 Nf6',
        idea: {
          en: 'Black dodges the trade and hits b2 with ...c5 and ...Qa5+.',
          es: 'Las negras evitan el cambio y atacan b2 con ...c5 y ...Da5+.',
        },
      },
      {
        id: 'trompowsky.e6',
        name: { en: '2...e6', es: '2...e6' },
        moves: 'd4 Nf6 Bg5 e6 | e4 h6 Bxf6 Qxf6',
        idea: {
          en: 'White gives the bishop for the knight to build a big center with e4.',
          es: 'Las blancas entregan el alfil por el caballo para formar un gran centro con e4.',
        },
      },
    ],
  },
  {
    id: 'kings-indian',
    name: { en: "King's Indian Defense", es: 'Defensa India de Rey' },
    eco: 'E60',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 g6', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6'],
    description: {
      en: 'Black allows a big white center, then attacks it with ...e5 or ...c5. Leads to sharp attacks on opposite wings.',
      es: 'Las negras permiten un gran centro blanco y luego lo atacan con ...e5 o ...c5. Lleva a ataques agudos en flancos opuestos.',
    },
    lines: [
      {
        id: 'kings-indian.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 | e5 O-O Nc6 d5 Ne7',
        idea: {
          en: 'After d5 the center locks: White attacks on the queenside, Black on the kingside with ...f5.',
          es: 'Tras d5 el centro se cierra: las blancas atacan en el flanco de dama y las negras en el de rey con ...f5.',
        },
      },
      {
        id: 'kings-indian.samisch',
        name: { en: 'Sämisch Variation', es: 'Variante Sämisch' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 | O-O Be3 e5',
        idea: {
          en: 'White secures e4 with f3 and often castles long to attack with g4 and h4.',
          es: 'Las blancas aseguran e4 con f3 y a menudo enrocan largo para atacar con g4 y h4.',
        },
      },
      {
        id: 'kings-indian.four-pawns',
        name: { en: 'Four Pawns Attack', es: 'Ataque de los Cuatro Peones' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 | O-O Nf3 c5 d5',
        idea: {
          en: 'White builds a huge center with four pawns; Black must undermine it quickly.',
          es: 'Las blancas forman un enorme centro con cuatro peones; las negras deben socavarlo rápido.',
        },
      },
      {
        id: 'kings-indian.fianchetto',
        name: { en: 'Fianchetto Variation', es: 'Variante del Fianchetto' },
        moves: 'd4 Nf6 c4 g6 Nf3 Bg7 g3 | O-O Bg2 d6 O-O',
        idea: {
          en: 'White mirrors Black’s fianchetto for a solid, positional game.',
          es: 'Las blancas replican el fianchetto negro para un juego sólido y posicional.',
        },
      },
      {
        id: 'kings-indian.mar-del-plata',
        name: { en: 'Classical, Mar del Plata', es: 'Clásica, Mar del Plata' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 | d5 Ne7 Ne1 Nd7 f3 f5 Be3',
        idea: {
          en: 'The main battle of the KID: White on the queenside, Black storms with ...f5-f4 and ...g5.',
          es: 'La gran batalla de la India de Rey: las blancas en el flanco de dama, las negras avanzan con ...f5-f4 y ...g5.',
        },
      },
      {
        id: 'kings-indian.bayonet',
        name: { en: 'Classical, Bayonet Attack', es: 'Clásica, Ataque Bayoneta' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 | Nh5 Re1',
        idea: {
          en: 'White rushes b4 to open the queenside before Black’s attack arrives.',
          es: 'Las blancas avanzan b4 para abrir el flanco de dama antes de que llegue el ataque negro.',
        },
      },
      {
        id: 'kings-indian.petrosian',
        name: { en: 'Petrosian Variation', es: 'Variante Petrosian' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 | a5 Bg5 h6 Bh4',
        idea: {
          en: 'White closes the center at once and pins the f6 knight.',
          es: 'Las blancas cierran el centro de inmediato y clavan el caballo de f6.',
        },
      },
      {
        id: 'kings-indian.averbakh',
        name: { en: 'Averbakh Variation', es: 'Variante Averbakh' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 | c5 d5',
        idea: {
          en: 'Bg5 restrains ...e5 and ...f5; Black reacts with ...c5.',
          es: 'Ag5 frena ...e5 y ...f5; las negras reaccionan con ...c5.',
        },
      },
      {
        id: 'kings-indian.makogonov',
        name: { en: 'Makogonov Variation', es: 'Variante Makogonov' },
        moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 h3 | O-O Be3 e5 d5',
        idea: {
          en: 'h3 prepares Be3 and g4 while preventing ...Ng4.',
          es: 'h3 prepara Ae3 y g4 mientras impide ...Cg4.',
        },
      },
    ],
  },
  {
    id: 'grunfeld',
    name: { en: 'Grünfeld Defense', es: 'Defensa Grünfeld' },
    eco: 'D80',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 g6 Nc3 d5'],
    description: {
      en: 'Black lets White build a center and then attacks it with pieces, especially the g7 bishop.',
      es: 'Las negras dejan que las blancas formen un centro y luego lo atacan con piezas, especialmente el alfil de g7.',
    },
    lines: [
      {
        id: 'grunfeld.exchange',
        name: { en: 'Exchange Variation', es: 'Variante del Cambio' },
        moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 | Nxc3 bxc3 Bg7 Nf3 c5',
        idea: {
          en: 'White gets a big center; Black targets d4 with ...Bg7, ...c5 and ...Nc6.',
          es: 'Las blancas obtienen un gran centro; las negras apuntan a d4 con ...Ag7, ...c5 y ...Cc6.',
        },
      },
      {
        id: 'grunfeld.russian',
        name: { en: 'Russian System', es: 'Sistema Ruso' },
        moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 | dxc4 Qxc4 O-O e4',
        idea: {
          en: 'White pressures d5 with Qb3 and builds the center with e4 after regaining the pawn.',
          es: 'Las blancas presionan d5 con Db3 y forman el centro con e4 tras recuperar el peón.',
        },
      },
      {
        id: 'grunfeld.exchange-bc4',
        name: { en: 'Exchange, Classical (7.Bc4)', es: 'Cambio, Clásica (7.Ac4)' },
        moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 | c5 Ne2 Nc6 Be3 O-O O-O',
        idea: {
          en: 'White develops the knight to e2 to support d4 against the pressure.',
          es: 'Las blancas desarrollan el caballo a e2 para sostener d4 ante la presión.',
        },
      },
      {
        id: 'grunfeld.bf4',
        name: { en: '4.Bf4 Variation', es: 'Variante 4.Af4' },
        moves: 'd4 Nf6 c4 g6 Nc3 d5 Bf4 | Bg7 e3 c5',
        idea: {
          en: 'White develops the bishop actively and keeps the center solid.',
          es: 'Las blancas desarrollan el alfil activamente y mantienen el centro sólido.',
        },
      },
      {
        id: 'grunfeld.neo',
        name: { en: 'Neo-Grünfeld (3.g3)', es: 'Neo-Grünfeld (3.g3)' },
        moves: 'd4 Nf6 c4 g6 g3 d5 | Bg2 Bg7 cxd5 Nxd5 Nf3 O-O',
        idea: {
          en: 'A Grünfeld against the fianchetto: calmer positional play.',
          es: 'Una Grünfeld contra el fianchetto: juego posicional más tranquilo.',
        },
      },
    ],
  },
  {
    id: 'nimzo-indian',
    name: { en: 'Nimzo-Indian Defense', es: 'Defensa Nimzo-India' },
    eco: 'E20',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 e6 Nc3 Bb4'],
    description: {
      en: 'Black pins the c3 knight to fight for e4, ready to trade the bishop for structural damage.',
      es: 'Las negras clavan el caballo de c3 para luchar por e4, dispuestas a cambiar el alfil a cambio de daño estructural.',
    },
    lines: [
      {
        id: 'nimzo-indian.rubinstein',
        name: { en: 'Rubinstein Variation', es: 'Variante Rubinstein' },
        moves: 'd4 Nf6 c4 e6 Nc3 Bb4 e3 | O-O Bd3 d5 Nf3 c5 O-O',
        idea: {
          en: 'White develops solidly with e3, Bd3 and Nf3 and castles quickly.',
          es: 'Las blancas desarrollan con solidez con e3, Ad3 y Cf3 y enrocan rápido.',
        },
      },
      {
        id: 'nimzo-indian.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 | O-O a3 Bxc3+ Qxc3',
        idea: {
          en: 'With Qc2 White avoids doubled pawns and keeps the bishop pair.',
          es: 'Con Dc2 las blancas evitan los peones doblados y conservan la pareja de alfiles.',
        },
      },
      {
        id: 'nimzo-indian.samisch',
        name: { en: 'Sämisch Variation', es: 'Variante Sämisch' },
        moves: 'd4 Nf6 c4 e6 Nc3 Bb4 a3 | Bxc3+ bxc3 c5',
        idea: {
          en: 'White forces the trade, accepting doubled c-pawns for the bishop pair and center.',
          es: 'Las blancas fuerzan el cambio, aceptando peones c doblados a cambio de la pareja de alfiles y el centro.',
        },
      },
      {
        id: 'nimzo-indian.huebner',
        name: { en: 'Rubinstein, Hübner Variation', es: 'Rubinstein, Variante Hübner' },
        moves: 'd4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3 Bxc3+ bxc3 | d6',
        idea: {
          en: 'Black gives the bishop pair and builds a dark-square blockade with ...d6 and ...e5.',
          es: 'Las negras ceden la pareja de alfiles y forman un bloqueo en casillas negras con ...d6 y ...e5.',
        },
      },
      {
        id: 'nimzo-indian.leningrad',
        name: { en: 'Leningrad Variation', es: 'Variante Leningrado' },
        moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 | h6 Bh4 c5 d5',
        idea: {
          en: 'White pins back and grabs space with d5.',
          es: 'Las blancas contraclavan y ganan espacio con d5.',
        },
      },
      {
        id: 'nimzo-indian.kasparov',
        name: { en: 'Kasparov Variation (4.Nf3)', es: 'Variante Kaspárov (4.Cf3)' },
        moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Nf3 | c5 g3',
        idea: {
          en: 'White plans a fianchetto, often transposing to Catalan-like positions.',
          es: 'Las blancas planean un fianchetto, a menudo transponiendo a posiciones tipo Catalana.',
        },
      },
    ],
  },
  {
    id: 'bogo-indian',
    name: { en: 'Bogo-Indian Defense', es: 'Defensa Bogo-India' },
    eco: 'E11',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 e6 Nf3 Bb4+'],
    description: {
      en: 'A Nimzo-Indian cousin: when White avoids Nc3, Black checks on b4 anyway to ease development.',
      es: 'Pariente de la Nimzo-India: cuando las blancas evitan Cc3, las negras dan jaque en b4 igualmente para facilitar el desarrollo.',
    },
    lines: [
      {
        id: 'bogo-indian.qe7',
        name: { en: 'Nimzowitsch Variation (4...Qe7)', es: 'Variante Nimzowitsch (4...De7)' },
        moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 | g3 Nc6',
        idea: {
          en: 'Black keeps the bishop and prepares ...Nc6 and ...e5.',
          es: 'Las negras conservan el alfil y preparan ...Cc6 y ...e5.',
        },
      },
      {
        id: 'bogo-indian.nbd2',
        name: { en: '4.Nbd2 Variation', es: 'Variante 4.Cbd2' },
        moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 | b6 a3 Bxd2+ Bxd2 Bb7',
        idea: {
          en: 'White blocks with the knight to gain the bishop pair after a3.',
          es: 'Las blancas tapan con el caballo para ganar la pareja de alfiles tras a3.',
        },
      },
    ],
  },
  {
    id: 'queens-indian',
    name: { en: "Queen's Indian Defense", es: 'Defensa India de Dama' },
    eco: 'E12',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 e6 Nf3 b6'],
    description: {
      en: 'Black fianchettoes the queen’s bishop to control e4 and the long diagonal. Solid and strategic.',
      es: 'Las negras fianchettan el alfil de dama para controlar e4 y la gran diagonal. Sólida y estratégica.',
    },
    lines: [
      {
        id: 'queens-indian.ba6',
        name: { en: 'Fianchetto, 4...Ba6', es: 'Fianchetto, 4...Aa6' },
        moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 | b3 Bb4+ Bd2 Be7',
        idea: {
          en: 'Black attacks c4 at once with ...Ba6, provoking b3.',
          es: 'Las negras atacan c4 de inmediato con ...Aa6, provocando b3.',
        },
      },
      {
        id: 'queens-indian.bb7',
        name: { en: 'Fianchetto, 4...Bb7', es: 'Fianchetto, 4...Ab7' },
        moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Bb7 | Bg2 Be7 O-O O-O',
        idea: {
          en: 'The classical setup: both bishops fight for the long diagonal.',
          es: 'El esquema clásico: ambos alfiles luchan por la gran diagonal.',
        },
      },
      {
        id: 'queens-indian.petrosian',
        name: { en: 'Petrosian Variation', es: 'Variante Petrosian' },
        moves: 'd4 Nf6 c4 e6 Nf3 b6 a3 | Bb7 Nc3 d5 cxd5 Nxd5',
        idea: {
          en: 'a3 prevents ...Bb4 so White can play Nc3 and build a strong center.',
          es: 'a3 impide ...Ab4 para que las blancas jueguen Cc3 y formen un centro fuerte.',
        },
      },
    ],
  },
  {
    id: 'dutch',
    name: { en: 'Dutch Defense', es: 'Defensa Holandesa' },
    eco: 'A80',
    side: 'black',
    group: 'd4',
    roots: ['d4 f5'],
    description: {
      en: 'Black grabs control of e4 with ...f5, aiming for kingside play in unbalanced positions.',
      es: 'Las negras controlan e4 con ...f5, buscando juego en el flanco de rey en posiciones desequilibradas.',
    },
    lines: [
      {
        id: 'dutch.leningrad',
        name: { en: 'Leningrad Variation', es: 'Variante Leningrado' },
        moves: 'd4 f5 g3 Nf6 Bg2 g6 | Nf3 Bg7 O-O O-O c4 d6',
        idea: {
          en: 'Black combines ...f5 with a kingside fianchetto, often followed by ...e5.',
          es: 'Las negras combinan ...f5 con un fianchetto de rey, a menudo seguido de ...e5.',
        },
      },
      {
        id: 'dutch.stonewall',
        name: { en: 'Stonewall Variation', es: 'Variante Stonewall' },
        moves: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6',
        idea: {
          en: 'Pawns on c6-d5-e6-f5 form a “stone wall” and give Black a strong e4 outpost.',
          es: 'Los peones en c6-d5-e6-f5 forman un “muro de piedra” y dan a las negras un fuerte puesto en e4.',
        },
      },
      {
        id: 'dutch.classical',
        name: { en: 'Classical Variation', es: 'Variante Clásica' },
        moves: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 | O-O O-O c4 d6',
        idea: {
          en: 'A flexible setup with ...e6, ...Be7 and ...d6, keeping ...e5 in reserve.',
          es: 'Un esquema flexible con ...e6, ...Ae7 y ...d6, guardando ...e5 en reserva.',
        },
      },
      {
        id: 'dutch.staunton',
        name: { en: 'Staunton Gambit', es: 'Gambito Staunton' },
        moves: 'd4 f5 e4 | fxe4 Nc3 Nf6 Bg5',
        idea: {
          en: 'White sacrifices a pawn to open lines against Black’s weakened kingside.',
          es: 'Las blancas sacrifican un peón para abrir líneas contra el flanco de rey debilitado.',
        },
      },
      {
        id: 'dutch.hopton',
        name: { en: 'Hopton Attack (2.Bg5)', es: 'Ataque Hopton (2.Ag5)' },
        moves: 'd4 f5 Bg5 | h6 Bh4 g5 Bg3 Nf6',
        idea: {
          en: 'White provokes weakening pawn moves on the kingside.',
          es: 'Las blancas provocan avances de peones que debilitan el flanco de rey.',
        },
      },
    ],
  },
  {
    id: 'benoni',
    name: { en: 'Benoni Defense', es: 'Defensa Benoni' },
    eco: 'A60',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 c5'],
    description: {
      en: 'Black challenges d4 with ...c5. After d5, the Modern Benoni creates an imbalanced structure with a queenside pawn majority.',
      es: 'Las negras desafían d4 con ...c5. Tras d5, la Benoni Moderna crea una estructura desequilibrada con mayoría de peones en el flanco de dama.',
    },
    lines: [
      {
        id: 'benoni.modern',
        name: { en: 'Modern Benoni, Classical', es: 'Benoni Moderna, Clásica' },
        moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 | e4 g6 Nf3 Bg7 Be2 O-O O-O',
        idea: {
          en: 'White has a central majority, Black a queenside majority and an active g7 bishop.',
          es: 'Las blancas tienen mayoría central; las negras, mayoría en el flanco de dama y un alfil de g7 activo.',
        },
      },
      {
        id: 'benoni.flick-knife',
        name: { en: 'Taimanov (Flick-Knife) Attack', es: 'Ataque Taimanov' },
        moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+',
        idea: {
          en: 'White grabs space with f4 and disrupts Black’s development with Bb5+.',
          es: 'Las blancas ganan espacio con f4 y molestan el desarrollo negro con Ab5+.',
        },
      },
    ],
  },
  {
    id: 'benko',
    name: { en: 'Benko Gambit', es: 'Gambito Benko' },
    eco: 'A57',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 c5 d5 b5'],
    description: {
      en: 'Black sacrifices a queenside pawn for long-term pressure on the open a- and b-files.',
      es: 'Las negras sacrifican un peón del flanco de dama a cambio de presión duradera en las columnas a y b abiertas.',
    },
    lines: [
      {
        id: 'benko.accepted',
        name: { en: 'Accepted', es: 'Aceptado' },
        moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 | Bxa6 Nc3 d6',
        idea: {
          en: 'The rooks and the a6 bishop pressure White’s queenside for many moves.',
          es: 'Las torres y el alfil de a6 presionan el flanco de dama blanco durante muchas jugadas.',
        },
      },
      {
        id: 'benko.declined',
        name: { en: 'Declined (4.Nf3)', es: 'Rehusado (4.Cf3)' },
        moves: 'd4 Nf6 c4 c5 d5 b5 Nf3 | g6 cxb5 a6',
        idea: {
          en: 'White delays the capture and develops, avoiding the main gambit lines.',
          es: 'Las blancas retrasan la captura y desarrollan, evitando las líneas principales del gambito.',
        },
      },
    ],
  },
  {
    id: 'budapest',
    name: { en: 'Budapest Gambit', es: 'Gambito Budapest' },
    eco: 'A51',
    side: 'black',
    group: 'd4',
    roots: ['d4 Nf6 c4 e5'],
    description: {
      en: 'Black offers the e-pawn on move two for quick piece activity. A great surprise weapon.',
      es: 'Las negras ofrecen el peón e en la segunda jugada a cambio de actividad rápida de piezas. Un gran arma sorpresa.',
    },
    lines: [
      {
        id: 'budapest.main',
        name: { en: 'Main Line (3...Ng4)', es: 'Línea principal (3...Cg4)' },
        moves: 'd4 Nf6 c4 e5 dxe5 Ng4 | Bf4 Nc6 Nf3 Bb4+',
        idea: {
          en: 'Black attacks e5 with pieces and regains the pawn in many lines.',
          es: 'Las negras atacan e5 con piezas y recuperan el peón en muchas líneas.',
        },
      },
      {
        id: 'budapest.fajarowicz',
        name: { en: 'Fajarowicz Variation', es: 'Variante Fajarowicz' },
        moves: 'd4 Nf6 c4 e5 dxe5 Ne4 | Nf3 Nc6 a3',
        idea: {
          en: 'The knight jumps to e4 instead, setting tactical traps.',
          es: 'El caballo salta a e4 en su lugar, tendiendo trampas tácticas.',
        },
      },
    ],
  },

  // ───────────────────────────── Flank ───────────────────────────────
  {
    id: 'english',
    name: { en: 'English Opening', es: 'Apertura Inglesa' },
    eco: 'A10',
    side: 'white',
    group: 'flank',
    roots: ['c4'],
    description: {
      en: 'White controls d5 from the flank with c4, often followed by a kingside fianchetto. Flexible and positional.',
      es: 'Las blancas controlan d5 desde el flanco con c4, a menudo seguido de un fianchetto de rey. Flexible y posicional.',
    },
    lines: [
      {
        id: 'english.reversed-sicilian',
        name: { en: 'Reversed Sicilian', es: 'Siciliana Invertida' },
        moves: 'c4 e5 | Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6',
        idea: {
          en: 'A Sicilian with colors reversed: White has an extra tempo.',
          es: 'Una Siciliana con colores invertidos: las blancas tienen un tiempo extra.',
        },
      },
      {
        id: 'english.symmetrical',
        name: { en: 'Symmetrical Variation', es: 'Variante Simétrica' },
        moves: 'c4 c5 | Nc3 Nc6 g3 g6 Bg2 Bg7',
        idea: {
          en: 'Both sides mirror each other with fianchettoes and fight for d5/d4.',
          es: 'Ambos bandos se reflejan con fianchettos y luchan por d5/d4.',
        },
      },
      {
        id: 'english.anglo-indian',
        name: { en: 'Anglo-Indian Defense', es: 'Defensa Anglo-India' },
        moves: 'c4 Nf6 | Nc3 g6 g3 Bg7 Bg2 O-O',
        idea: {
          en: 'Black answers with ...Nf6 and a King’s Indian-style setup.',
          es: 'Las negras responden con ...Cf6 y un esquema al estilo India de Rey.',
        },
      },
      {
        id: 'english.four-knights',
        name: { en: 'Four Knights Variation', es: 'Variante de los Cuatro Caballos' },
        moves: 'c4 e5 Nc3 Nf6 Nf3 Nc6 | g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7',
        idea: {
          en: 'A reversed Sicilian Dragon-like structure with an extra tempo for White.',
          es: 'Una estructura tipo Dragón invertido con un tiempo extra para las blancas.',
        },
      },
      {
        id: 'english.botvinnik',
        name: { en: 'Botvinnik System', es: 'Sistema Botvinnik' },
        moves: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 | d6 Nge2',
        idea: {
          en: 'White clamps d5 with c4 and e4 and plays for f4 later.',
          es: 'Las blancas dominan d5 con c4 y e4 y más tarde juegan f4.',
        },
      },
      {
        id: 'english.mikenas',
        name: { en: 'Mikenas-Carls Variation', es: 'Variante Mikenas-Carls' },
        moves: 'c4 Nf6 Nc3 e6 e4 | d5 e5 d4 exf6 dxc3 bxc3 Qxf6 d4',
        idea: {
          en: 'White grabs the center with e4 and e5, leading to tactical play.',
          es: 'Las blancas toman el centro con e4 y e5, llevando a un juego táctico.',
        },
      },
    ],
  },
  {
    id: 'reti',
    name: { en: 'Réti Opening', es: 'Apertura Réti' },
    eco: 'A09',
    side: 'white',
    group: 'flank',
    roots: ['Nf3 d5 c4'],
    description: {
      en: 'A hypermodern opening: White attacks the d5 pawn from the flank with Nf3 and c4.',
      es: 'Una apertura hipermoderna: las blancas atacan el peón de d5 desde el flanco con Cf3 y c4.',
    },
    lines: [
      {
        id: 'reti.main',
        name: { en: 'Main Line (2...e6)', es: 'Línea principal (2...e6)' },
        moves: 'Nf3 d5 c4 | e6 g3 Nf6 Bg2 Be7 O-O O-O',
        idea: {
          en: 'White fianchettoes and keeps the central tension, often transposing to a Catalan.',
          es: 'Las blancas fianchettan y mantienen la tensión central, transponiendo a menudo a una Catalana.',
        },
      },
      {
        id: 'reti.advance',
        name: { en: 'Advance Variation (2...d4)', es: 'Variante del Avance (2...d4)' },
        moves: 'Nf3 d5 c4 d4 | e3 Nc6 exd4 Nxd4',
        idea: {
          en: 'Black gains space with ...d4, a Benoni with colors reversed.',
          es: 'Las negras ganan espacio con ...d4, una Benoni con colores invertidos.',
        },
      },
    ],
  },
  {
    id: 'kia',
    name: { en: 'King’s Indian Attack', es: 'Ataque Indio de Rey' },
    eco: 'A07',
    side: 'white',
    group: 'flank',
    roots: ['Nf3 d5 g3', 'e4 e6 d3'],
    description: {
      en: 'A system: White plays Nf3, g3, Bg2, O-O, d3 and e4 against almost anything, then attacks on the kingside.',
      es: 'Un sistema: las blancas juegan Cf3, g3, Ag2, O-O, d3 y e4 contra casi todo, y luego atacan en el flanco de rey.',
    },
    lines: [
      {
        id: 'kia.main',
        name: { en: 'Main Setup', es: 'Esquema principal' },
        moves: 'Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4',
        idea: {
          en: 'White completes the setup and fights for the center with e4.',
          es: 'Las blancas completan el esquema y luchan por el centro con e4.',
        },
      },
      {
        id: 'kia.vs-french',
        name: { en: 'vs French Setup', es: 'Contra esquema Francesa' },
        moves: 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O',
        idea: {
          en: 'Against ...e6, White plays e5 later and attacks the black king.',
          es: 'Contra ...e6, las blancas juegan luego e5 y atacan al rey negro.',
        },
      },
    ],
  },
  {
    id: 'bird',
    name: { en: 'Bird’s Opening', es: 'Apertura Bird' },
    eco: 'A02',
    side: 'white',
    group: 'flank',
    roots: ['f4'],
    description: {
      en: 'White controls e5 with f4, often reaching a Dutch Defense with an extra tempo.',
      es: 'Las blancas controlan e5 con f4, llegando a menudo a una Holandesa con un tiempo extra.',
    },
    lines: [
      {
        id: 'bird.main',
        name: { en: 'Main Line', es: 'Línea principal' },
        moves: 'f4 d5 Nf3 Nf6 e3 g6 b3 Bg7 Bb2 O-O Be2',
        idea: {
          en: 'A double fianchetto-style setup aimed at the e5 square.',
          es: 'Un esquema tipo doble fianchetto dirigido a la casilla e5.',
        },
      },
      {
        id: 'bird.from',
        name: { en: 'From’s Gambit', es: 'Gambito From' },
        moves: 'f4 e5 | fxe5 d6 exd6 Bxd6 Nf3 g5',
        idea: {
          en: 'Black’s sharpest answer: a pawn sacrifice to attack White’s king immediately.',
          es: 'La respuesta más aguda de las negras: un sacrificio de peón para atacar al rey blanco de inmediato.',
        },
      },
    ],
  },
];
