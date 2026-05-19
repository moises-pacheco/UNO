/**
 * AUDIOS
 */

const psychosocial = document.getElementById("psychosocial");

/**
 * BOTÓN PARA LA MÚSICA
 */

let iniciar_pausar = 1;

const btn_musica = document.getElementById("btn-musica");


/*LISTENER PARA LLAMAR A LA FUNCIÓN */
btn_musica.addEventListener("click", () => {
  iniciar_pausar_musica();
});



/*LÓGICA PARA PAUSAR Y REPRODUCIFR LA MÚSICA */

function iniciar_pausar_musica() {
    if (iniciar_pausar % 2 == 0) {
        btn_musica.textContent = "🔇";
        psychosocial.pause();
        iniciar_pausar++;
        console.log(iniciar_pausar);
    } else {
        btn_musica.textContent = "🔊";
        psychosocial.play();
        psychosocial.volume = 0.05;
        iniciar_pausar++;
    }

    console.log(iniciar_pausar);
}

