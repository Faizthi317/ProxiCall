export const ENGINE_TYPES = ['FPT', 'VSAV', 'VLC', 'VSR', 'VLCG', 'UMH'];

export const STATUS_COLORS = {
  DISPONIBLE: 'ok',
  'EN DÉPART': 'warn',
  INDISPO: 'ko',
};

export function formatTime(d = new Date()) {
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function genBaseEngines(n = 12) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    const t = ENGINE_TYPES[Math.floor(Math.random() * ENGINE_TYPES.length)];
    list.push({
      id: i,
      name: `${t}-${i}`,
      type: t,
      status: ['DISPONIBLE', 'EN DÉPART', 'INDISPO'][Math.floor(Math.random() * 3)],
      updatedAt: new Date(),
    });
  }
  return list;
}

export function sampleDepartures() {
  return [
    { id: 1, kind: 'SAP', location: 'Centre-ville', time: new Date(), engines: ['VSAV-2'] },
    { id: 2, kind: 'INC', location: 'Quartier Nord', time: new Date(), engines: ['FPT-1', 'VLC-3'] },
  ];
}

export function sampleActivity() {
  return [
    { id: 1, title: 'VSAV-2 parti en SAP', time: new Date() },
    { id: 2, title: 'FPT-1 disponible', time: new Date() },
    { id: 3, title: 'Nouveau message départ INC', time: new Date() },
  ];
}
