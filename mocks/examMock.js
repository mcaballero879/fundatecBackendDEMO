export const mockExam = {
  id: 1,
  title: "Evaluación Clase 1 - Introducción a Redes",
  durationMinutes: 30,
  questions: [
    {
      id: 1,
      text: "¿Cuál de los siguientes dispositivos opera principalmente en la Capa 2 (Enlace de Datos) del modelo OSI interconectando equipos en una misma red LAN?",
      options: [
        { id: 'a', text: 'Router' },
        { id: 'b', text: 'Switch' },
        { id: 'c', text: 'Cable UTP' },
        { id: 'd', text: 'Modem' }
      ],
      correct: 'b'
    },
    {
      id: 2,
      text: "Un usuario necesita conectar dos oficinas ubicadas en ciudades distintas a miles de kilómetros. ¿Qué tipo de red se utiliza para esta cobertura?",
      options: [
        { id: 'a', text: 'LAN (Local Area Network)' },
        { id: 'b', text: 'WLAN (Wireless LAN)' },
        { id: 'c', text: 'WAN (Wide Area Network)' },
        { id: 'd', text: 'PAN (Personal Area Network)' }
      ],
      correct: 'c'
    },
    {
      id: 3,
      text: "En el modelo OSI, ¿cuál es la capa encargada de asignar las direcciones IP de origen y destino a los paquetes de datos?",
      options: [
        { id: 'a', text: 'Capa 1 - Física' },
        { id: 'b', text: 'Capa 2 - Enlace de Datos' },
        { id: 'c', text: 'Capa 3 - Red' },
        { id: 'd', text: 'Capa 4 - Transporte' }
      ],
      correct: 'c'
    },
    {
      id: 4,
      text: "¿Cuál de los siguientes conectores es el estándar utilizado habitualmente en el cableado estructurado con cable de par trenzado (UTP)?",
      options: [
        { id: 'a', text: 'RJ-11' },
        { id: 'b', text: 'RJ-45' },
        { id: 'c', text: 'BNC' },
        { id: 'd', text: 'SMA' }
      ],
      correct: 'b'
    },
    {
      id: 5,
      text: "¿Qué norma de ponchado para cableado estructurado es la más extendida a nivel comercial para la ordenación de hilos de colores?",
      options: [
        { id: 'a', text: 'T568A' },
        { id: 'b', text: 'T568B' },
        { id: 'c', text: 'ISO 9001' },
        { id: 'd', text: 'IEEE 802.11' }
      ],
      correct: 'b'
    }
  ]
};