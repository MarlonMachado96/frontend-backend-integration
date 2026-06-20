export const CATEGORIES = [
  {
    key: 'communication',
    label: 'Comunicação',
    icon: '📡',
    description: 'Internet, telefonia e TV — Starlink, SGO, Intelsat.',
    image: '/images/communication.jpg',
  },
  {
    key: 'navigation',
    label: 'Navegação',
    icon: '📍',
    description: 'GNSS — GPS, Galileo e GLONASS.',
    image: '/images/navigation.jpg',
  },
  {
    key: 'earth_observation',
    label: 'Observação da Terra',
    icon: '🌍',
    description: 'Meteorologia e monitoramento ambiental.',
    image: '/images/earth-observation.jpg',
  },
  {
    key: 'science',
    label: 'Ciência',
    icon: '🔬',
    description: 'ISS, Hubble e exploração espacial.',
    image: '/images/science.jpg',
  },
  {
    key: 'military',
    label: 'Militar',
    icon: '🛡️',
    description: 'Reconhecimento e defesa nacional.',
    image: '/images/military.jpg',
  },
];

export function getCategory(key) {
  return CATEGORIES.find((c) => c.key === key) || CATEGORIES[0];
}
