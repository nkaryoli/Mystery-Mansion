# Mystery Mansion

Aventura interactiva de escape room ambientada en la mansión Blackwood. El jugador completa una historia colocando opciones en sus huecos, resuelve los acertijos de cada estancia y toma decisiones que cambian el recorrido y el desenlace.

## Demo

### Página de inicio (prólogo)

![Prólogo de la mansión Blackwood](docs/screenshots/intro-arrival.png)

### Reglas del juego (prólogo)

![Prólogo de la mansión Blackwood - reglas](docs/screenshots/intro3.png)

### Primera habitación

![Primera habitación con huecos de historia y banco de opciones](docs/screenshots/room1.png)

### Acertijo de cerradura

![Modal para resolver el acertijo de la estancia](docs/screenshots/puzzle1.png)

### Final de la partida

![Pantalla de desenlace según las decisiones tomadas](docs/screenshots/ending1.png)

## Cómo se juega

1. Recorre el prólogo paso a paso con **Continuar** (o **Anterior** para retroceder), o bien sáltalo para ir directo al inicio.
2. En cada estancia, arrastra una opción de cada grupo hacia el hueco correspondiente de la historia.
3. Pulsa **Confirmar** para validar:
   - **Verde:** combinación completa válida para la estancia.
   - **Amarillo:** la opción encaja en alguna ruta posible, pero el conjunto aún no es válido.
   - **Rojo:** la opción no corresponde a ninguna solución válida o el hueco está vacío.
4. Cuando la combinación de huecos sea correcta, abre y resuelve el acertijo de la cerradura para desbloquear el avance. Usa **Limpiar** cuando quieras vaciar las selecciones.
5. Tus decisiones determinan la ruta de la segunda sala y uno de los tres finales.

## Audio y guardado

- Incluye música ambiental por escena y efectos de sonido, junto con control de silencio.
- Si recargas la página durante una partida, el juego se pausa y permite reanudar con el audio sincronizado.
- El progreso de la partida se guarda en el almacenamiento de sesión del navegador (`sessionStorage`) durante la sesión activa.

## Recorrido

- **El vestíbulo en penumbra:** completa la historia y abre la cerradura numérica.
- **El estudio del anticuario o la galería de retratos:** la elección anterior determina la ruta. Ordena la secuencia de símbolos siguiendo la pista.
- **El sótano y la salida:** completa la última historia y resuelve la palabra clave para alcanzar uno de los tres finales.

## Tecnologías

- Vue 3 y TypeScript.
- Vue Router para la navegación entre vistas.
- Vite para desarrollo y compilación.
- Tailwind CSS para los estilos.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run type-check` | Comprueba los tipos de TypeScript y Vue. |
| `npm run build` | Ejecuta la comprobación de tipos y genera la versión de producción. |
| `npm run preview` | Sirve localmente la compilación de producción. Ejecuta antes `npm run build`. |

## Estructura principal

```text
src/
├── components/   # Componentes de interfaz, prólogo, salas y modales de acertijos
├── composables/  # Estado de la partida, validación y gestión de audio
├── data/         # Historias, opciones, rutas, acertijos y finales
├── router/       # Rutas y navegación de la aplicación
└── views/        # Vistas de inicio, estancia y final
public/
└── sounds/       # Música ambiental y efectos de sonido
```

## Requisitos

- Node.js `^22.18.0` o `>=24.12.0`.
- npm (se incluye con Node.js).

## Instalación y ejecución

Desde la carpeta del proyecto, instala las dependencias:

```sh
npm install
```

Inicia el servidor de desarrollo:

```sh
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.
