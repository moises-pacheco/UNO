$ cat << 'CODEEOF'
/**
 * ============================================================
 *  MAPPER: Convierte un objeto carta en la ruta de su imagen
 * ============================================================
 * 
 * Detecta automáticamente si es carta normal (Carta) o comodín (Cartas_Comodin)
 * y construye la ruta correspondiente según las imágenes disponibles.
 */
function construirRutaDeImagenDesdeCarta(carta) {
    // -------------------------------------------------------
    // 1. DETECTAR SI ES UN COMODÍN (CARTA +4 O CAMBIO DE COLOR)
    // -------------------------------------------------------
    // Los comodines son de tipo Cartas_Comodin y tienen la propiedad "nombre"
    // con valores: "Más cuatro" o "Cambio de color"
    
    if (carta.nombre === "Más cuatro") {
        // Ruta para la carta +4
        return "./img/cartas/cartas-comodin/+4-comodin.png";
    }
    
    if (carta.nombre === "Cambio de color") {
        // Ruta para la carta de cambio de color
        return "./img/cartas/cartas-comodin/cambiar-color-comodin.png";
    }
    // -------------------------------------------------------
    // 2. DETECTAR SI ES UNA CARTA DE BLOQUEO
    // -------------------------------------------------------
    if (carta.bloqueo === true) {
        // Ruta: ./img/cartas/cartas-{color}/bloqueo-color-{color}.png
        // Ejemplo: ./img/cartas/cartas-rojas/bloqueo-color-rojo.png
        return `./img/cartas/cartas-${carta.color}/bloqueo-color-${carta.color}.png`;
    }
    // -------------------------------------------------------
    // 3. DETECTAR SI ES UNA CARTA DE REVERSA ("DEVOLVER")
    // -------------------------------------------------------
    if (carta.reversa === true) {
        // Ruta: ./img/cartas/cartas-{color}/devolver-color-{color}.png
        // Ejemplo: ./img/cartas/cartas-azules/devolver-color-azul.png
        return `./img/cartas/cartas-${carta.color}/devolver-color-${carta.color}.png`;
    }
    // -------------------------------------------------------
    // 4. CARTA NORMAL CON NÚMERO
    // -------------------------------------------------------
    // Ruta: ./img/cartas/cartas-{color}/{numero}-color-{color}.png
    // Ejemplo: ./img/cartas/cartas-verdes/5-color-verde.png
    return `./img/cartas/cartas-${carta.color}/${carta.numero}-color-${carta.color}.png`;
}
/**
 * ============================================================
 *  RENDERIZADOR: Muestra la carta actual del jugador en el HTML
 * ============================================================
 * 
 * Toma el jugador, obtiene la carta en la posición "indice_actual",
 * y actualiza el src de la imagen en el HTML.
 * 
 * Requisito: el HTML debe tener: <img id="carta-jugador" ... />
 */
function renderizarCartaActualDelJugador(jugador) {
    // 1. Obtener la referencia al elemento <img> del HTML
    const elementoImagenCarta = document.getElementById("carta-jugador");
    // 2. Validar que el jugador tenga al menos una carta
    if (jugador.cartas.length === 0) {
        console.warn("El jugador no tiene cartas para mostrar.");
        elementoImagenCarta.src = "";        // Limpia la imagen
        elementoImagenCarta.alt = "Sin cartas";
        return;
    }
    // 3. Asegurarse de que el índice actual esté dentro del rango válido
    //    (Por si se eliminaron cartas y el índice quedó desactualizado)
    if (jugador.indice_actual >= jugador.cartas.length) {
        jugador.indice_actual = jugador.cartas.length - 1;
    }
    // 4. Obtener la carta en la posición actual del array de cartas
    const cartaActual = jugador.cartas[jugador.indice_actual];
    // 5. Convertir esa carta a la ruta de su imagen correspondiente
    const rutaDeLaImagen = construirRutaDeImagenDesdeCarta(cartaActual);
    // 6. Actualizar el elemento <img> del HTML con la nueva ruta
    elementoImagenCarta.src = rutaDeLaImagen;
    elementoImagenCarta.alt = `Carta en posición ${jugador.indice_actual}`;
    // 7. (Opcional) Actualizar también el contador de cartas en el HTML
    const elementoContadorCartas = document.querySelector(".cartas-jugador-cantidad p");
    if (elementoContadorCartas) {
        elementoContadorCartas.textContent = `${jugador.cartas.length} cartas`;
    }
    // 8. Log informativo para depuración
    console.log(
        `Mostrando carta ${jugador.indice_actual + 1} de ${jugador.cartas.length}:`,
        cartaActual
    );
}
/**
 * ============================================================
 *  CONFIGURAR TECLADO: Escucha las teclas A y D para navegar
 * ============================================================
 * 
 * - Tecla "d" (derecha): avanza al siguiente índice (cíclico)
 * - Tecla "a" (izquierda): retrocede al índice anterior (cíclico)
 * 
 * Después de mover el índice, vuelve a renderizar la carta.
 */
function configurarNavegacionPorTeclado(jugador) {
    // Escuchar el evento "keydown" en toda la página
    document.addEventListener("keydown", function (evento) {
        // Guardar el índice antes del cambio (para saber si realmente cambió)
        const indiceAntesDelCambio = jugador.indice_actual;
        // -------------------------------------------------------
        // TECLA "d" → SIGUIENTE CARTA (AVANZA)
        // -------------------------------------------------------
        if (evento.key === "d" || evento.key === "D") {
            // Si no es la última carta, avanza una posición
            if (jugador.indice_actual < jugador.cartas.length - 1) {
                jugador.indice_actual++;
            } else {
                // Si ya está en la última, vuelve a la primera (navegación cíclica)
                jugador.indice_actual = 0;
            }
        }
        // -------------------------------------------------------
        // TECLA "a" → CARTA ANTERIOR (RETROCEDE)
        // -------------------------------------------------------
        if (evento.key === "a" || evento.key === "A") {
            // Si no es la primera carta, retrocede una posición
            if (jugador.indice_actual > 0) {
                jugador.indice_actual--;
            } else {
                // Si ya está en la primera, va a la última (navegación cíclica)
                jugador.indice_actual = jugador.cartas.length - 1;
            }
        }
        // -------------------------------------------------------
        // Si el índice cambió, volver a renderizar la carta
        // -------------------------------------------------------
        if (jugador.indice_actual !== indiceAntesDelCambio) {
            renderizarCartaActualDelJugador(jugador);
        }
    });
    console.log("Navegación con teclas A (anterior) y D (siguiente) configurada.");
}
/**
 * ============================================================
 *  INICIALIZACIÓN: Ejemplo de cómo se usaría todo junto
 * ============================================================
 * 
 * Este bloque es solo un ejemplo. Debes adaptarlo a tu flujo
 * actual (por ejemplo, llamarlo después de repartir cartas).
 */
function inicializarVisualizacionDeCartas(jugador) {
    // 1. Agregar la propiedad "indice_actual" al jugador si no la tiene
    //    (Esta es la pieza clave: controla qué carta se está viendo)
    if (jugador.indice_actual === undefined) {
        jugador.indice_actual = 0;  // Empieza mostrando la primera carta
    }
    // 2. Renderizar la carta actual por primera vez
    renderizarCartaActualDelJugador(jugador);
    // 3. Activar la navegación con teclado (A y D)
    configurarNavegacionPorTeclado(jugador);
}
/**
 * ============================================================
 *  NOTAS IMPORTANTES
 * ============================================================
 * 
 * 1. Después de que el jugador RECIBA o LANCE una carta,
 *    debes llamar a: renderizarCartaActualDelJugador(jugador)
 *    para que el HTML se actualice.
 * 
 * 2. Si el jugador lanza la carta actual, esa carta se elimina
 *    del array y el índice puede quedar apuntando a una posición
 *    inválida. El renderizador ya maneja ese caso (lo corrige
 *    automáticamente).
 * 
 * 3. Las cartas +2 NO existen en tu clase Carta actualmente.
 *    Cuando las implementes, solo agrega otro if en la función
 *    construirRutaDeImagenDesdeCarta().
 */
CODEEOF
/**
 * ============================================================
 *  MAPPER: Convierte un objeto carta en la ruta de su imagen
 * ============================================================
 * 
 * Detecta automáticamente si es carta normal (Carta) o comodín (Cartas_Comodin)
 * y construye la ruta correspondiente según las imágenes disponibles.
 */
function construirRutaDeImagenDesdeCarta(carta) {
    // -------------------------------------------------------
    // 1. DETECTAR SI ES UN COMODÍN (CARTA +4 O CAMBIO DE COLOR)
    // -------------------------------------------------------
    // Los comodines son de tipo Cartas_Comodin y tienen la propiedad "nombre"
    // con valores: "Más cuatro" o "Cambio de color"
    
    if (carta.nombre === "Más cuatro") {
        // Ruta para la carta +4
        return "./img/cartas/cartas-comodin/+4-comodin.png";
    }
    
    if (carta.nombre === "Cambio de color") {
        // Ruta para la carta de cambio de color
        return "./img/cartas/cartas-comodin/cambiar-color-comodin.png";
    }
    // -------------------------------------------------------
    // 2. DETECTAR SI ES UNA CARTA DE BLOQUEO
    // -------------------------------------------------------
    if (carta.bloqueo === true) {
        // Ruta: ./img/cartas/cartas-{color}/bloqueo-color-{color}.png
        // Ejemplo: ./img/cartas/cartas-rojas/bloqueo-color-rojo.png
        return `./img/cartas/cartas-${carta.color}/bloqueo-color-${carta.color}.png`;
    }
    // -------------------------------------------------------
    // 3. DETECTAR SI ES UNA CARTA DE REVERSA ("DEVOLVER")
    // -------------------------------------------------------
    if (carta.reversa === true) {
        // Ruta: ./img/cartas/cartas-{color}/devolver-color-{color}.png
        // Ejemplo: ./img/cartas/cartas-azules/devolver-color-azul.png
        return `./img/cartas/cartas-${carta.color}/devolver-color-${carta.color}.png`;
    }
    // -------------------------------------------------------
    // 4. CARTA NORMAL CON NÚMERO
    // -------------------------------------------------------
    // Ruta: ./img/cartas/cartas-{color}/{numero}-color-{color}.png
    // Ejemplo: ./img/cartas/cartas-verdes/5-color-verde.png
    return `./img/cartas/cartas-${carta.color}/${carta.numero}-color-${carta.color}.png`;
}
/**
 * ============================================================
 *  RENDERIZADOR: Muestra la carta actual del jugador en el HTML
 * ============================================================
 * 
 * Toma el jugador, obtiene la carta en la posición "indice_actual",
 * y actualiza el src de la imagen en el HTML.
 * 
 * Requisito: el HTML debe tener: <img id="carta-jugador" ... />
 */
function renderizarCartaActualDelJugador(jugador) {
    // 1. Obtener la referencia al elemento <img> del HTML
    const elementoImagenCarta = document.getElementById("carta-jugador");
    // 2. Validar que el jugador tenga al menos una carta
    if (jugador.cartas.length === 0) {
        console.warn("El jugador no tiene cartas para mostrar.");
        elementoImagenCarta.src = "";        // Limpia la imagen
        elementoImagenCarta.alt = "Sin cartas";
        return;
    }
    // 3. Asegurarse de que el índice actual esté dentro del rango válido
    //    (Por si se eliminaron cartas y el índice quedó desactualizado)
    if (jugador.indice_actual >= jugador.cartas.length) {
        jugador.indice_actual = jugador.cartas.length - 1;
    }
    // 4. Obtener la carta en la posición actual del array de cartas
    const cartaActual = jugador.cartas[jugador.indice_actual];
    // 5. Convertir esa carta a la ruta de su imagen correspondiente
    const rutaDeLaImagen = construirRutaDeImagenDesdeCarta(cartaActual);
    // 6. Actualizar el elemento <img> del HTML con la nueva ruta
    elementoImagenCarta.src = rutaDeLaImagen;
    elementoImagenCarta.alt = `Carta en posición ${jugador.indice_actual}`;
    // 7. (Opcional) Actualizar también el contador de cartas en el HTML
    const elementoContadorCartas = document.querySelector(".cartas-jugador-cantidad p");
    if (elementoContadorCartas) {
        elementoContadorCartas.textContent = `${jugador.cartas.length} cartas`;
    }
    // 8. Log informativo para depuración
    console.log(
        `Mostrando carta ${jugador.indice_actual + 1} de ${jugador.cartas.length}:`,
        cartaActual
    );
}
/**
 * ============================================================
 *  CONFIGURAR TECLADO: Escucha las teclas A y D para navegar
 * ============================================================
 * 
 * - Tecla "d" (derecha): avanza al siguiente índice (cíclico)
 * - Tecla "a" (izquierda): retrocede al índice anterior (cíclico)
 * 
 * Después de mover el índice, vuelve a renderizar la carta.
 */
function configurarNavegacionPorTeclado(jugador) {
    // Escuchar el evento "keydown" en toda la página
    document.addEventListener("keydown", function (evento) {
        // Guardar el índice antes del cambio (para saber si realmente cambió)
        const indiceAntesDelCambio = jugador.indice_actual;
        // -------------------------------------------------------
        // TECLA "d" → SIGUIENTE CARTA (AVANZA)
        // -------------------------------------------------------
        if (evento.key === "d" || evento.key === "D") {
            // Si no es la última carta, avanza una posición
            if (jugador.indice_actual < jugador.cartas.length - 1) {
                jugador.indice_actual++;
            } else {
                // Si ya está en la última, vuelve a la primera (navegación cíclica)
                jugador.indice_actual = 0;
            }
        }
        // -------------------------------------------------------
        // TECLA "a" → CARTA ANTERIOR (RETROCEDE)
        // -------------------------------------------------------
        if (evento.key === "a" || evento.key === "A") {
            // Si no es la primera carta, retrocede una posición
            if (jugador.indice_actual > 0) {
                jugador.indice_actual--;
            } else {
                // Si ya está en la primera, va a la última (navegación cíclica)
                jugador.indice_actual = jugador.cartas.length - 1;
            }
        }
        // -------------------------------------------------------
        // Si el índice cambió, volver a renderizar la carta
        // -------------------------------------------------------
        if (jugador.indice_actual !== indiceAntesDelCambio) {
            renderizarCartaActualDelJugador(jugador);
        }
    });
    console.log("Navegación con teclas A (anterior) y D (siguiente) configurada.");
}
/**
 * ============================================================
 *  INICIALIZACIÓN: Ejemplo de cómo se usaría todo junto
 * ============================================================
 * 
 * Este bloque es solo un ejemplo. Debes adaptarlo a tu flujo
 * actual (por ejemplo, llamarlo después de repartir cartas).
 */
function inicializarVisualizacionDeCartas(jugador) {
    // 1. Agregar la propiedad "indice_actual" al jugador si no la tiene
    //    (Esta es la pieza clave: controla qué carta se está viendo)
    if (jugador.indice_actual === undefined) {
        jugador.indice_actual = 0;  // Empieza mostrando la primera carta
    }
    // 2. Renderizar la carta actual por primera vez
    renderizarCartaActualDelJugador(jugador);
    // 3. Activar la navegación con teclado (A y D)
    configurarNavegacionPorTeclado(jugador);
}
/**
 * ============================================================
 *  NOTAS IMPORTANTES
 * ============================================================
 * 
 * 1. Después de que el jugador RECIBA o LANCE una carta,
 *    debes llamar a: renderizarCartaActualDelJugador(jugador)
 *    para que el HTML se actualice.
 * 
 * 2. Si el jugador lanza la carta actual, esa carta se elimina
 *    del array y el índice puede quedar apuntando a una posición
 *    inválida. El renderizador ya maneja ese caso (lo corrige
 *    automáticamente).
 * 
 * 3. Las cartas +2 NO existen en tu clase Carta actualmente.
 *    Cuando las implementes, solo agrega otro if en la función
 *    construirRutaDeImagenDesdeCarta().
 */