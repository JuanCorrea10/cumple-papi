/* =========================================================
   1. ANIMACIONES AL SCROLL — IntersectionObserver
   =========================================================
   Esto ya lo conoces de la web de mamá: vigila los elementos
   con la clase .fade-in y, cuando aparecen en pantalla, les
   añade la clase .visible para que el CSS los anime.
   ========================================================= */
const elementosAnimados = document.querySelectorAll('.fade-in');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

elementosAnimados.forEach((elemento) => observador.observe(elemento));


/* =========================================================
   2. TARJETA QUE SE VOLTEA   👉 (lo haremos en el PASO 2)
   ========================================================= */
const tarjeta =  document.getElementById('tarjeta');

tarjeta.addEventListener('click', () => {
    tarjeta.classList.toggle('volteada');
});

/* =========================================================
   3. CONFETI AL HACER CLIC
   =========================================================
   Cuando se hace clic en el botón, creamos 80 papelitos de
   colores y los soltamos desde arriba. Cada uno aparece en
   una posición distinta, con color distinto y velocidad
   distinta, para que se vea natural.
   ========================================================= */

// 1) Agarramos el botón (igual que agarraste la tarjeta 😉)
const botonConfeti = document.getElementById('boton-confeti');

// 2) Una lista (array) con los colores posibles del confeti.
//    👉 PUEDES CAMBIAR ESTOS COLORES A TU GUSTO.
const colores = ['#d4af37', '#c97bec', '#ffffff', '#ff6b6b', '#4ecdc4', '#a06bff'];

// 3) Escuchamos el clic del botón
botonConfeti.addEventListener('click', () => {

    // 4) EL BUCLE: repetimos 200 veces (i va de 0 a 199)
    for (let i = 0; i < 200; i++) {

        // a) Creamos un papelito nuevo (un <div> vacío)
        const papelito = document.createElement('div');

        // b) Le ponemos la clase .confeti (para que el CSS lo anime)
        papelito.classList.add('confeti');

        // c) Lo colocamos en una posición horizontal AL AZAR.
        //    Math.random() da un número al azar entre 0 y 1.
        //    Multiplicado por 100 da entre 0 y 100 (vw = ancho de pantalla).
        papelito.style.left = (Math.random() * 100) + 'vw';

        // d) Le damos un color AL AZAR de nuestra lista.
        const colorAlAzar = colores[Math.floor(Math.random() * colores.length)];
        papelito.style.backgroundColor = colorAlAzar;

        // e) Una velocidad de caída AL AZAR (entre 2 y 5 segundos),
        //    así no caen todos al mismo tiempo.
        papelito.style.animationDuration = (Math.random() * 3 + 2) + 's';

        // f) Lo metemos en la página (dentro del <body>)
        document.body.appendChild(papelito);

        // g) Después de 5 segundos lo borramos, para no llenar
        //    la página de papelitos invisibles.
        setTimeout(() => papelito.remove(), 5000);
    }
});


/* =========================================================
   4. CARRUSEL DE FOTOS
   =========================================================
   Movemos la fila de fotos a izquierda/derecha con las flechas.
   La clave es la variable "indice": dice qué foto se ve.
   ========================================================= */

// Agarramos el escenario, TODAS las fotos y las dos flechas.
// querySelectorAll devuelve una LISTA con todas las .cover-img
const coverflow  = document.getElementById('coverflow');
const fotos      = coverflow.querySelectorAll('.cover-img');
const flechaIzq  = document.getElementById('flecha-izq');
const flechaDer  = document.getElementById('flecha-der');

// indice = qué foto está en el centro. Usamos "let" porque cambia.
let indice = 0;
const total = fotos.length;

// Esta función recorre TODAS las fotos (con forEach) y le pone a
// cada una su clase según dónde debe ir: centro, izquierda o derecha.
// forEach es como el bucle for, pero más cómodo para listas: nos da
// cada foto y su posición (i) automáticamente.
function actualizarCoverflow() {
    fotos.forEach((foto, i) => {
        // 1) le quitamos cualquier posición que tuviera antes
        foto.classList.remove('activa', 'izquierda', 'derecha');

        // 2) le damos la que le toca ahora
        if (i === indice) {
            foto.classList.add('activa');                   // la del centro
        } else if (i === (indice - 1 + total) % total) {
            foto.classList.add('izquierda');                // la anterior
        } else if (i === (indice + 1) % total) {
            foto.classList.add('derecha');                  // la siguiente
        }
        // si no es ninguna, se queda oculta (su estilo por defecto)
    });
}

// Flecha derecha: avanzamos. El "% total" (módulo) hace que después
// de la última foto vuelva a la primera → la rueda no tiene fin.
flechaDer.addEventListener('click', () => {
    indice = (indice + 1) % total;
    actualizarCoverflow();
});

// Flecha izquierda: retrocedemos (el "+ total" evita números negativos)
flechaIzq.addEventListener('click', () => {
    indice = (indice - 1 + total) % total;
    actualizarCoverflow();
});

// Llamamos la función UNA vez al cargar, para colocar las fotos al inicio
actualizarCoverflow();


/* =========================================================
   5. BOTÓN DE MÚSICA   ✍️ (este lo escribes TÚ — repaso de mamá)
   =========================================================
   Te dejo las variables agarradas. Tu reto: escribir el
   addEventListener('click', ...) debajo.
   ========================================================= */
const cancion     = document.getElementById('cancion');
const botonMusica = document.getElementById('boton-musica');

// 👉 ESCRIBE TU CÓDIGO AQUÍ ABAJO:
//    Al hacer clic en botonMusica:
//      · si la canción está en pausa (cancion.paused es verdadero):
//            reproduce  -> cancion.play()
//            y enciende las ondas -> botonMusica.classList.add('sonando')
//      · si NO (ya está sonando):
//            pausa -> cancion.pause()
//            y apaga las ondas -> botonMusica.classList.remove('sonando')
botonMusica.addEventListener('click', () => {
    if (cancion.paused) {
        cancion.play();
        botonMusica.classList.add('sonando');
    } else {
        cancion.pause();
        botonMusica.classList.remove('sonando');
    }
});