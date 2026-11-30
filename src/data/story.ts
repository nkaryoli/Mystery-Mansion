export const STORY = {
  room1: {
    title: 'El vestíbulo en penumbra',
    image: '/src/assets/images/lobby1.jpg',
    clue: 'El reloj marca 09:42. Lee las horas al revés.',
    puzzleCode: '249',
    baseText:
      'La puerta de la mansión Blackwood se cierra de golpe a tu espalda. En la oscuridad apenas distingues [g1] para alumbrarte, mientras sobre la mesilla brilla [g2]. De pronto, oyes un rasguño leve tras [g3] y el aire se vuelve helado.',
    options: {
      g1: ['una linterna parpadeante', 'una vela a medio derretir', 'la luz azul del móvil'],
      g2: ['una llave de latón', 'una nota escrita con tinta roja', 'un reloj de bolsillo parado'],
      g3: ['la cortina de terciopelo', 'el espejo agrietado', 'la escalera de madera'],
    },
    solutions: {
      stealth: { g1: 0, g2: 0, g3: 0 },
      risk: { g1: 2, g2: 1, g3: 2 },
    },
  },

  // room2: {
  //   title: 'El estudio del anticuario',
  //   stealthImage: '/src/assets/images/stealth-study.jpg',
  //   riskImage: '/src/assets/images/risky-study.jpg',
  //   stealthText:
  //     'Avanzas en silencio pegado a la pared sin despertar a nadie. Al entrar al estudio, la luz de tu linterna roza [g1] sobre el escritorio, mientras en la pared cuelga [g2]. Para abrir el cajón oculto necesitas [g3] sin hacer ruido.',
  //   riskText:
  //     'Cruzas el pasillo con el pulso acelerado y un chirrido delata tus pasos. Al entrar al estudio, la penumbra revela [g1] sobre el escritorio y [g2] colgando de la pared. Sabes que necesitas [g3] rápido antes de que se oigan pasos en el piso de arriba.',
  //   clue: 'Primero la noche, luego lo que abre, después el ave del tejado y al final lo que queda.',
  //   puzzleSolution: ['moon', 'key', 'raven', 'skull'],
  //   options: {
  //     g1: ['una lupa de bronce', 'un tintero seco', 'un cuchillo abrecartas'],
  //     g2: [
  //       'un cuadro con la mirada torcida',
  //       'un mapa antiguo de la casa',
  //       'una lámpara de cristal',
  //     ],
  //     g3: ['una horquilla metálica', 'un pañuelo manchado', 'una moneda pesada'],
  //   },
  //   solution: { g1: 0, g2: 1, g3: 0 },
  // },

  room2: {
    stealth: {
      title: 'El estudio del anticuario',
      image: '/src/assets/images/stealth-study1.jpg',
      text: 'Avanzas en silencio pegado a la pared sin despertar a nadie. Al entrar al estudio, la luz de tu linterna roza [g1] sobre el escritorio, mientras en la pared cuelga [g2]. Para abrir el cajón oculto necesitas [g3] sin hacer ruido.',
      clue: 'Primero la noche, luego lo que abre, después el ave del tejado y al final lo que queda.',
      puzzleSolution: ['moon', 'key', 'raven', 'skull'],
      options: {
        g1: ['una lupa de bronce', 'un tintero seco', 'un cuchillo abrecartas'],
        g2: [
          'un cuadro con la mirada torcida',
          'un mapa antiguo de la casa',
          'una lámpara de cristal',
        ],
        g3: ['una horquilla metálica', 'un pañuelo manchado', 'una moneda pesada'],
      },
      solution: { g1: 0, g2: 1, g3: 0 },
    },
    risk: {
      title: 'La galería de retratos',
      image: '/src/assets/images/risk-study1.jpg',
      text: 'Cruzas el pasillo con el pulso acelerado y un chirrido delata tus pasos. La puerta principal queda bloqueada, así que te desvías hacia una galería alargada: sobre una consola descansa [g1], frente a ti cuelga [g2] y junto al paso secreto distingues [g3] antes de que se oigan pasos arriba.',
      clue: 'La cera fría no ilumina, la mirada rota señala el cuadro y el mecanismo se esconde detrás de la madera.',
      puzzleSolution: ['moon', 'key', 'raven', 'skull'],
      options: {
        g1: ['un candelabro apagado', 'una caja de música abierta', 'un busto de mármol agrietado'],
        g2: [
          'un retrato con los ojos rasgados',
          'un tapiz polvoriento',
          'un espejo cubierto con una sábana',
        ],
        g3: [
          'un pasador de hierro oxidado',
          'una palanca oculta tras el marco',
          'una cadena suelta',
        ],
      },
      solution: { g1: 0, g2: 0, g3: 1 },
    },
  },

  room3: {
    title: 'El sótano y la salida',
    image: '/src/assets/images/basement1.jpg',
    clue: 'No es correr, es lo que haces cuando logras escapar.',
    puzzleCode: 'HUIDA',
    baseText:
      'Bajas al sótano y ves el cerrojo final de la mansión. A tu izquierda asoma [g1], en el suelo yace [g2] y sobre el panel metálico destaca [g3]. Es tu última oportunidad para salir antes de que el edificio quede sellado.',
    options: {
      g1: ['una rejilla de ventilación floja', 'una tubería goteando', 'un saco de carbón'],
      g2: ['una palanca oxidada', 'una cuerda anudada', 'un frasco de aceite'],
      g3: ['un teclado de letras gastadas', 'un interruptor de emergencia', 'una cerradura doble'],
    },
    solutions: {
      clean: { g1: 0, g2: 0, g3: 0 },
      narrow: { g1: 0, g2: 1, g3: 0 },
      edge: { g1: 1, g2: 0, g3: 0 },
    },
  },

  endings: {
    clean: {
      title: 'Final 1: Huida limpia',
      image: '/src/assets/images/clean-ending.jpg',
      text: 'Introduces HUIDA, haces palanca en el cerrojo y la puerta cede sin apenas ruido. Sales corriendo a la noche lluviosa y miras atrás por última vez: la mansión queda en silencio y estás a salvo.',
    },
    narrow: {
      title: 'Final 2: Huida por los pelos',
      image: '/src/assets/images/narrow-ending.jpg',
      text: 'Tecleas HUIDA a toda prisa y te cuelas por la rejilla justo cuando el cerrojo empieza a echarse. Sales raspado y empapado al exterior, pero libre antes de que la trampa se cierre.',
    },
    edge: {
      title: 'Final 3: Huida al límite',
      image: '/src/assets/images/edge-ending.jpg',
      text: 'El código HUIDA desbloquea el mecanismo en el último segundo. Forcejeas con lo que tienes a mano, el cerrojo salta con un golpe seco y logras salir a la calle con el corazón a mil mientras la puerta se cierra tras de ti.',
    },
  },
} as const
