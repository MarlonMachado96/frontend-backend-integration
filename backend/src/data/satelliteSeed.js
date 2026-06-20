const SATELLITE_SEED_DATA = [
  // ── Comunicação ──
  {
    name: 'Starlink (representante)',
    noradId: 44713,
    category: 'communication',
    operator: 'SpaceX',
    description:
      'Mega-constelação em Órbita Terrestre Baixa (LEO) com milhares de satélites. Fornece internet de banda larga e baixa latência globalmente.',
    tleLine1: '1 44713U 19074A   24001.50000000  .00012345  00000-0  12345-3 0  9991',
    tleLine2: '2 44713  53.0000 180.0000 0001001  90.0000 270.0000 15.50000000 12345',
    latitude: 0,
    longitude: -75,
    altitude: 550,
    status: 'active',
  },
  {
    name: 'SGO — Satélite Geoestacionário de Defesa',
    noradId: 39070,
    category: 'communication',
    operator: 'Forças Armadas do Brasil',
    description:
      'Satélite geoestacionário brasileiro para comunicações militares seguras e conectividade em regiões isoladas do território nacional.',
    tleLine1: '1 39070U 13003A   24001.50000000  .00000000  00000-0  00000-0 0  9992',
    tleLine2: '2 39070   0.0000  70.0000 0000001   0.0000  90.0000  1.00270000 12346',
    latitude: 0,
    longitude: -70,
    altitude: 35786,
    status: 'active',
  },
  {
    name: 'Intelsat 39',
    noradId: 44476,
    category: 'communication',
    operator: 'Intelsat',
    description:
      'Satélite comercial geoestacionário usado mundialmente para transmissão de grandes volumes de dados, TV e rádio.',
    tleLine1: '1 44476U 19049A   24001.50000000  .00000000  00000-0  00000-0 0  9993',
    tleLine2: '2 44476   0.0500  62.0000 0000001   0.0000  90.0000  1.00270000 12347',
    latitude: 0,
    longitude: 62,
    altitude: 35786,
    status: 'active',
  },

  // ── Navegação (GNSS) ──
  {
    name: 'GPS IIF-12',
    noradId: 41019,
    category: 'navigation',
    operator: 'US Space Force',
    description:
      'Parte da constelação GPS com ~30 satélites em órbita média. O celular precisa de pelo menos 4 satélites simultâneos para calcular posição exata.',
    tleLine1: '1 41019U 15066A   24001.50000000  .00000000  00000-0  00000-0 0  9994',
    tleLine2: '2 41019  55.0000 200.0000 0001001  90.0000 270.0000  2.00000000 12348',
    latitude: 55,
    longitude: -120,
    altitude: 20200,
    status: 'active',
  },
  {
    name: 'Galileo FOC FM19',
    noradId: 41859,
    category: 'navigation',
    operator: 'ESA / União Europeia',
    description:
      'Rede europeia de navegação global, concorrente do GPS, garantindo independência tecnológica na navegação por satélite.',
    tleLine1: '1 41859U 16071A   24001.50000000  .00000000  00000-0  00000-0 0  9995',
    tleLine2: '2 41859  56.0000  10.0000 0001001  90.0000 270.0000  1.90000000 12349',
    latitude: 56,
    longitude: 10,
    altitude: 23222,
    status: 'active',
  },
  {
    name: 'GLONASS-M',
    noradId: 36111,
    category: 'navigation',
    operator: 'Roscosmos',
    description:
      'Constelação russa de navegação global, alternativa ao GPS e ao Galileo para posicionamento e sincronização.',
    tleLine1: '1 36111U 10009A   24001.50000000  .00000000  00000-0  00000-0 0  9996',
    tleLine2: '2 36111  64.8000  45.0000 0001001  90.0000 270.0000  2.10000000 12350',
    latitude: 64.8,
    longitude: 45,
    altitude: 19100,
    status: 'active',
  },

  // ── Observação da Terra ──
  {
    name: 'GOES-16',
    noradId: 41866,
    category: 'earth_observation',
    operator: 'NOAA / NASA',
    description:
      'Satélite meteorológico geoestacionário que monitora furacões, tempestades e permite previsão do tempo em tempo real.',
    tleLine1: '1 41866U 16071B   24001.50000000  .00000000  00000-0  00000-0 0  9997',
    tleLine2: '2 41866   0.0000 -75.2000 0000001   0.0000  90.0000  1.00270000 12351',
    latitude: 0,
    longitude: -75.2,
    altitude: 35786,
    status: 'active',
  },
  {
    name: 'CBERS-04A',
    noradId: 44883,
    category: 'earth_observation',
    operator: 'INPE / CNSA (Brasil/China)',
    description:
      'Programa Sino-Brasileiro de Recursos Terrestres. Gera imagens para monitorar desmatamento na Amazônia, uso do solo e agricultura.',
    tleLine1: '1 44883U 19087A   24001.50000000  .00012345  00000-0  12345-3 0  9998',
    tleLine2: '2 44883  97.8000 320.0000 0001001  90.0000 270.0000 14.80000000 12352',
    latitude: -5,
    longitude: -52,
    altitude: 778,
    status: 'active',
  },
  {
    name: 'Landsat 9',
    noradId: 49260,
    category: 'earth_observation',
    operator: 'NASA / USGS',
    description:
      'Continuação do programa de observação terrestre mais longo (desde 1972). Fundamental para mudanças climáticas e expansão urbana.',
    tleLine1: '1 49260U 21088A   24001.50000000  .00012345  00000-0  12345-3 0  9999',
    tleLine2: '2 49260  98.2000 250.0000 0001001  90.0000 270.0000 14.50000000 12353',
    latitude: 38,
    longitude: -122,
    altitude: 705,
    status: 'active',
  },

  // ── Ciência e Exploração ──
  {
    name: 'Estação Espacial Internacional (ISS)',
    noradId: 25544,
    category: 'science',
    operator: 'NASA / Roscosmos / ESA / JAXA',
    description:
      'Maior objeto feito pelo homem no espaço. Laboratório orbital habitado por astronautas de várias nações para pesquisa em microgravidade.',
    tleLine1: '1 25544U 98067A   24001.50000000  .00016717  00000-0  10270-3 0  9993',
    tleLine2: '2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.49815379 56353',
    latitude: 51.6,
    longitude: -47.5,
    altitude: 420,
    status: 'active',
  },
  {
    name: 'Telescópio Espacial Hubble',
    noradId: 20580,
    category: 'science',
    operator: 'NASA / ESA',
    description:
      'Em órbita desde 1990, revolucionou a astronomia ao capturar imagens do universo profundo sem interferência atmosférica terrestre.',
    tleLine1: '1 20580U 90037B   24001.50000000  .00012345  00000-0  12345-3 0  9990',
    tleLine2: '2 20580  28.4700 120.0000 0002801  90.0000 270.0000 15.10000000 12354',
    latitude: 28.5,
    longitude: -80,
    altitude: 540,
    status: 'active',
  },

  // ── Militar ──
  {
    name: 'Satélite de Reconhecimento (classificado)',
    noradId: 99001,
    category: 'military',
    operator: 'Classificado',
    description:
      'Categoria de satélites militares e de espionagem usados para reconhecimento, interceptação de sinais e detecção de lançamentos. Detalhes operacionais não são públicos.',
    tleLine1: '1 99001U 00001A   24001.50000000  .00000000  00000-0  00000-0 0  9901',
    tleLine2: '2 99001  63.4000 180.0000 0001001  90.0000 270.0000  1.50000000  9901',
    latitude: 63.4,
    longitude: 180,
    altitude: 800,
    status: 'active',
  },
];

module.exports = SATELLITE_SEED_DATA;
