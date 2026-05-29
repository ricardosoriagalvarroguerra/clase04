// Los seis temas que recorre la clase sobre la economía abierta.
//
// Igual que en la clase anterior, está pensada para alumnos de derecho que se
// acercan a la macroeconomía por primera vez. Cada tema tiene una pregunta de
// fondo, una idea en una línea y el ancla argentina con la que aterriza.

export interface Tema {
  id: string
  number: string
  topic: string
  question: string
  oneLine: string
}

export const temas: Tema[] = [
  {
    id: 'concepto',
    number: '1',
    topic: 'Abrir la economía',
    question: '¿Qué significa que una economía esté “abierta”?',
    oneLine:
      'Un país que comercia y se financia con el resto del mundo: entran y salen bienes, servicios y capitales.',
  },
  {
    id: 'balanza-pagos',
    number: '2',
    topic: 'Balanza de pagos',
    question: '¿Cómo se anota todo lo que un país intercambia con el mundo?',
    oneLine:
      'Es la “contabilidad” del país frente al exterior: todo lo que entra y sale de dólares queda registrado.',
  },
  {
    id: 'balanza-comercial',
    number: '3',
    topic: 'Balanza comercial',
    question: '¿Vendemos al mundo más de lo que le compramos?',
    oneLine:
      'Exportaciones menos importaciones. Si vendemos más, hay superávit; si compramos más, déficit.',
  },
  {
    id: 'tipo-cambio',
    number: '4',
    topic: 'Tipo de cambio',
    question: '¿Cuánto vale un dólar y por qué importa tanto?',
    oneLine:
      'El precio del dólar en pesos. Mueve el valor de todo lo que importamos, exportamos y ahorramos.',
  },
  {
    id: 'regimenes',
    number: '5',
    topic: 'Regímenes cambiarios',
    question: '¿Quién decide el precio del dólar: el mercado o el Estado?',
    oneLine:
      'Fijo, flotante o algo en el medio. Cada régimen reparte de otra forma los riesgos y los costos.',
  },
  {
    id: 'banco-central',
    number: '6',
    topic: 'El Banco Central y el mundo',
    question: '¿Para qué sirven las reservas y cuándo interviene el Banco Central?',
    oneLine:
      'Guarda los dólares del país y los usa para sostener el tipo de cambio y pagar lo que se debe afuera.',
  },
]
