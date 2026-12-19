const PROJECT_ID = 'doble-cara'

// URL de l'API de Firestore: retorna els documents de la col·lecció "polaroids"
const URL_FIRESTORE =
  `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/polaroids?pageSize=50`

// Converteix "/img/foto.jpg" en una URL completa que funciona a Firebase Hosting, a GitHub Pages i en local. Es calcula a partir de la pàgina actual, per això també funciona dins de variables CSS (que si no, es resolen respecte al fitxer CSS).
export const ruta = (p) => {
  const net = String(p).trim()
  if (/^https?:/.test(net)) return net
  return new URL(net.replace(/^\//, ''), document.baseURI).href
}

// Firestore REST envia cada valor "embolicat", per exemple { stringValue: "Hola" }.
// Aquesta funció el "desembolica" i retorna només "Hola".
function valor(c) {
  if (!c) return undefined
  if ('stringValue' in c) return c.stringValue
  if ('integerValue' in c) return Number(c.integerValue)
  if ('doubleValue' in c) return c.doubleValue
  if ('mapValue' in c) {
    const camps = c.mapValue.fields ?? {}
    return Object.fromEntries(
      Object.entries(camps).map(([k, v]) => [k, valor(v)])
    )
  }
  return undefined
}

// Adapta els noms dels camps de Firebase (català) als que usa el component Polaroid
function adaptarVersio(v) {
  return {
    imagen: ruta(v.imatge),
    frase: v.frase,
    fecha: v.data,
    descripcion: v['descripció'],
  }
}

// ---------- FONT 1: Firebase amb fetch ----------
async function desdeFirebase() {
  const resposta = await fetch(URL_FIRESTORE)
  if (!resposta.ok) throw new Error(`Firestore ha respost ${resposta.status}`)

  const json = await resposta.json()
  const docs = json.documents ?? []
  if (!docs.length) throw new Error('Firestore no té dades')

  return docs
    .map((doc) => {
      const d = valor({ mapValue: { fields: doc.fields } })
      return {
        id: doc.name.split('/').pop(),
        orden: Number(d.ordre ?? d.orden),
        blanca: adaptarVersio(d.blanca),
        negra: adaptarVersio(d.negra),
      }
    })
    .sort((a, b) => (a.orden || 99) - (b.orden || 99))
}

// ---------- FONT 2: JSON propi amb fetch ----------
async function desdeJSON() {
  const resposta = await fetch(ruta('dades/polaroids.json'))
  if (!resposta.ok) throw new Error('No es pot carregar el JSON local')

  const dades = await resposta.json()
  return dades.map((p) => ({
    ...p,
    blanca: { ...p.blanca, imagen: ruta(p.blanca.imagen) },
    negra: { ...p.negra, imagen: ruta(p.negra.imagen) },
  }))
}

// ---------- Funció que utilitza MonView ----------
export async function carregarPolaroids() {
  try {
    return { polaroids: await desdeFirebase(), font: 'Firebase' }
  } catch (error) {
    console.warn('Firebase no disponible, uso el JSON local:', error)
    return { polaroids: await desdeJSON(), font: 'JSON local' }
  }
}