# El Aberroncho

Juego de plataformas en 2D para navegador, pensado para ordenador, móvil y tablet. Un runner con barba tiene que llegar a la ermita esquivando a los tipos con jersey, patillas y perilla que embisten, y vencer al Aberroncho, armado con un salchichón.

![Portada del juego](docs/portada.jpg)

## Jugar

Abre `index.html` en un navegador. No hace falta instalar nada: todo está en ese archivo, y solo los tipos de letra se cargan de Google Fonts.

| Acción | Teclado | Pantalla táctil |
| --- | --- | --- |
| Moverse | Flechas o A / D | Joystick con el pulgar izquierdo |
| Saltar | Espacio, flecha arriba o W | Tocar la parte derecha (mantener para saltar más) |
| Golpear | X, J o K | Botón del puño, o deslizar en pleno salto |
| Pausa y ajustes | Escape o P | Botón de pausa |

También funciona con mando.

## Recorrido

1. **Las viñas**: ruedas dentadas, pinchos y plantas de las que salen insectos.
2. **Los tejados**: tejas que se caen, plataformas móviles y una campana.
3. **La bodega**: barriles, una cuba de vino, una puerta con tiempo y un laberinto.
4. **La estampida**: vienen todos detrás.
5. **El Aberroncho**: jefe final, tres golpes cuando está aturdido.

Hay cinco vidas, puntos de control, uvas para recoger y cinco estrellas escondidas.

## Código

`index.html` se genera a partir de `src/`. Edita los archivos de `src/` y vuelve a generarlo:

```
npm run build
```

| Archivo | Contenido |
| --- | --- |
| `src/motor.js` | Física, mapa, enemigos, trampas y jefe. No depende del navegador |
| `src/personajes.js` | Utilidades de dibujo y piezas de los personajes |
| `src/esqueleto.js` | Poses y animación |
| `src/escenario.js` | Terreno, casas, bodega y ermita |
| `src/fondos.js` | Capas de fondo y objetos móviles |
| `src/dibujo.js` | Pintado de cada fotograma, cámara y luz |
| `src/juego.js` | Sonido, mandos, marcadores, ajustes y bucle principal |
| `src/plantilla.html`, `src/estilos.css` | Página e interfaz |

## Versión

El número de versión está en `package.json` y aparece en la portada. Con cada cambio se sube ahí (`npm version patch --no-git-tag-version`) y se ejecuta `npm run build`.

El icono se dibuja con el propio código del juego. Si cambia el personaje, `npm run iconos` lo vuelve a generar en `icons/` (necesita Playwright).

## Pruebas

```
npm test
```

Un jugador automático comprueba que se puede llegar a la meta. Otra prueba comprueba que el jefe cae con tres golpes y que las cinco estrellas se alcanzan. Necesita Node.js y no usa dependencias.
