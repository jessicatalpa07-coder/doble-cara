import { ruta } from '../connexions/polaroids'

// Configuració de cada món (fons, títol, cistella).
export const mons = {
  blanca: {
    nom: 'Món blau',
    titol: 'Clica les fotos!',
    fons: ruta('img/paret-blava.jpg'),
    cistella: ruta('img/cistella.png'),
  },
  negra: {
    nom: 'Món vermell',
    titol: 'No clicar les fotos!',
    fons: ruta('img/paret-vermella.jpg'),
    cistella: ruta('img/cistella.png'),
  },
}