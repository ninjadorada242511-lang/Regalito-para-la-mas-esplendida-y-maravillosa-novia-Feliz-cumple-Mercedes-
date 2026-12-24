
document.addEventListener("DOMContentLoaded", () => {

    // ===================================
    // ELEMENTOS DE LA PANTALLA
    // ===================================

    const escena = document.getElementById("escena");
    const pantallaInicio = document.querySelector(".cielo");
    const boton = document.getElementById("comenzarViaje");

    const portalPantalla =
        document.getElementById("transicionPortal");

    const escenaUniverso =
        document.getElementById("escenaUniverso");

    const nombreUniverso =
        document.getElementById("nombreUniverso");

    const imagenUniverso =
        document.getElementById("imagenUniverso");

    const fraseUniverso = document.getElementById("fraseUniverso");

    const continuarUniverso =
        document.getElementById("siguienteUniverso");

    const retrocederUniverso =
    document.getElementById("anteriorUniverso");
    
    const mensajePortal =
        document.querySelector(".textoPortal");

    const pantallaFinal =
        document.getElementById("pantallaFinal");

    const volverInicio =
        document.getElementById("volverInicio");



// ===================================
// ESTRELLAS DE PORTALES Y UNIVERSOS
// ===================================

function agregarEstrellasFondo(fondo, cantidad = 220) {

    if (fondo.dataset.estrellasCreadas === "true") {
        return;
    }

    fondo.dataset.estrellasCreadas = "true";

    for (let i = 0; i < cantidad; i++) {

        const estrella = document.createElement("div");

        estrella.classList.add("estrella");

        // Distribución por todo el fondo
        estrella.style.left = Math.random() * 100 + "%";
        estrella.style.top = Math.random() * 100 + "%";

        const tamaño = Math.random() * 2.5 + 1;

        estrella.style.width = tamaño + "px";
        estrella.style.height = tamaño + "px";

        // Cada estrella tiene su propio brillo
        estrella.style.animationName = "brillar";

        estrella.style.animationDuration =
            (3.5 + Math.random() * 3) + "s";

        estrella.style.animationDelay =
            (Math.random() * 5) + "s";

        estrella.style.animationIterationCount = "infinite";
        estrella.style.animationDirection = "alternate";
        estrella.style.animationTimingFunction = "ease-in-out";

        fondo.appendChild(estrella);
    }
}


// ===================================
// COMPROBAR ELEMENTOS
// ===================================

const elementosFaltantes = [];

if (!escena) elementosFaltantes.push("escena");
if (!pantallaInicio) elementosFaltantes.push(".cielo");
if (!boton) elementosFaltantes.push("comenzarViaje");
if (!portalPantalla) elementosFaltantes.push("transicionPortal");
if (!escenaUniverso) elementosFaltantes.push("escenaUniverso");
if (!nombreUniverso) elementosFaltantes.push("nombreUniverso");
if (!imagenUniverso) elementosFaltantes.push("imagenUniverso");
if (!continuarUniverso) elementosFaltantes.push("siguienteUniverso");
if (!mensajePortal) elementosFaltantes.push(".textoPortal");
if (!pantallaFinal) elementosFaltantes.push("pantallaFinal");
if (!volverInicio) elementosFaltantes.push("volverInicio");

if (elementosFaltantes.length > 0) {
    console.error("Elementos que faltan en el HTML:", elementosFaltantes);
    return;
}

// ===================================
// CREAR LOS CIELOS ESTRELLADOS
// ===================================

agregarEstrellasFondo(portalPantalla, 220);
agregarEstrellasFondo(escenaUniverso, 220);
agregarEstrellasFondo(pantallaFinal, 220);

    // ===================================
    // CONSTELACIONES
    // ===================================

    const constelaciones = [

        {
            nombre: "Leo",

            puntos: [
                [110, 437],
                [300, 282],
                [680, 225],
                [680, 142],
                [825, 73],
                [910, 90],
                [810, 248],
                [840, 345],
                [365, 366]
            ],

            lineas: [
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [2, 6],
                [6, 7],
                [7, 8],
                [8, 0]
            ]
        },

        {
            nombre: "Capricornio",

            puntos: [
                [150, 400],
                [240, 390],
                [400, 310],
                [520, 265],
                [820, 90],
                [815, 0],
                [790, 195],
                [750, 405],
                [745, 470],
                [450, 480]
            ],

            lineas: [
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [4, 6],
                [6, 7],
                [7, 8],
                [8, 9],
                [9, 0]
            ]
        }

    ];


    // ===================================
    // CREAR SVG
    // ===================================

    const svgNS = "http://www.w3.org/2000/svg";

    const cieloEstelar =
        document.createElementNS(svgNS, "svg");

    cieloEstelar.setAttribute("viewBox", "0 0 1000 500");

    cieloEstelar.setAttribute(
        "preserveAspectRatio",
        "none"
    );

    cieloEstelar.classList.add("constelaciones");

    Object.assign(cieloEstelar.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        zIndex: "1",
        pointerEvents: "none"
    });


    // ===================================
    // DIBUJAR CONSTELACIONES
    // ===================================

    constelaciones.forEach(constelacion => {

        const grupo =
            document.createElementNS(svgNS, "g");

        if (constelacion.nombre === "Capricornio") {
            grupo.setAttribute(
                "transform",
                "translate(420 15) scale(0.45)"
            );
        }

        if (constelacion.nombre === "Leo") {
            grupo.setAttribute(
                "transform",
                "translate(0 245) scale(0.5)"
            );
        }

        constelacion.lineas.forEach(([a, b]) => {

            const linea =
                document.createElementNS(svgNS, "line");

            linea.setAttribute(
                "x1",
                constelacion.puntos[a][0]
            );

            linea.setAttribute(
                "y1",
                constelacion.puntos[a][1]
            );

            linea.setAttribute(
                "x2",
                constelacion.puntos[b][0]
            );

            linea.setAttribute(
                "y2",
                constelacion.puntos[b][1]
            );

            linea.setAttribute("stroke", "#a8d8ff");
            linea.setAttribute("stroke-width", "1.5");
            linea.setAttribute("opacity", "0.8");

            linea.classList.add("linea-constelacion");

            grupo.appendChild(linea);
        });

        constelacion.puntos.forEach(([x, y]) => {

            const estrella =
                document.createElementNS(svgNS, "circle");

            estrella.setAttribute("cx", x);
            estrella.setAttribute("cy", y);
            estrella.setAttribute("r", "3.5");
            estrella.setAttribute("fill", "#ffffff");

            estrella.setAttribute(
                "filter",
                "drop-shadow(0 0 5px #8fcaff)"
            );

            estrella.classList.add("estrella-constelacion");

            grupo.appendChild(estrella);
        });

        cieloEstelar.appendChild(grupo);
    });

    escena.appendChild(cieloEstelar);

    // COPIAR LAS CONSTELACIONES A LA PANTALLA FINAL

const cieloEstelarFinal = cieloEstelar.cloneNode(true);

cieloEstelarFinal.classList.add("constelaciones-final");

pantallaFinal.appendChild(cieloEstelarFinal);

// ===================================
// CREAR LAS 170 ESTRELLAS DEL CIELO
// ===================================

const cantidadEstrellas = 170;

for (let i = 0; i < cantidadEstrellas; i++) {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    const tamaño = Math.random() * 3 + 1;

    estrella.style.width = tamaño + "px";
    estrella.style.height = tamaño + "px";

    estrella.style.animationDuration =
        (2 + Math.random() * 3) + "s";

    estrella.style.animationDelay =
        (Math.random() * 3) + "s";

    escena.appendChild(estrella);
}

    // ===================================
    // LOS 13 UNIVERSOS
    // ===================================

    const universos = [

        {
            nombre: "Helluva Boss",
            imagen: "helluva-boss.png",
            primario: "#ff3030",
            secundario: "#171717"
        },

        {
            nombre: "Deltarune",
            imagen: "deltarune.png",
            primario: "#b56cff",
            secundario: "#ff83c9"
        },

        {
            nombre: "Steven Universe",
            imagen: "steven-universe.png",
            primario: "#55d9ff",
            secundario: "#ff4c60"
        },

        {
            nombre: "Miraculous: Las aventuras de los homosexuales",
            imagen: "miraculous.png",
            primario: "#ff8b24",
            secundario: "#242424"
        },

        {
            nombre: "El Libro de la Vida",
            imagen: "el-libro-de-la-vida.png",
            primario: "#fff1c2",
            secundario: "#d6a83f"
        },

        {
            nombre: "Avatar: La leyenda del amor",
            imagen: "avatar.png",
            primario: "#ed4545",
            secundario: "#397bff"
        },

        {
            nombre: "Poppy Playtime",
            imagen: "poppy-playtime.png",
            primario: "#ffac2f",
            secundario: "#9b4dff"
        },

        {
            nombre: "La Casa Búho",
            imagen: "casa-buho.png",
            primario: "#a45bff",
            secundario: "#f4edff"
        },

        {
            nombre: "Hora de Aventura",
            imagen: "hora-de-aventura.png",
            primario: "#ffe34a",
            secundario: "#50db34"
        },

        {
            nombre: "Electro Andes",
            imagen: "electro-andes.png",
            primario: "#168bff",
            secundario: "#873dff"
        },

        {
            nombre: "Spiderpool",
            imagen: "spiderpool.png",
            primario: "#ff303c",
            secundario: "#176cff"
        },

        {
            nombre: "Countryhumans",
            imagen: "countryhumans.png",
            primario: "#69d9ff",
            secundario: "#ffe45c"
        },

        {
            nombre: "El Caballero y su Reina",
            imagen: "el-caballero-y-su-reina.png",
            primario: "#9bdcff",
            secundario: "#f2dcdc"
        }

    ];


    // ===================================
    // VARIABLES DEL RECORRIDO
    // ===================================

    let universoActual = 0;
    let viajando = false;

    let temporizadorPortal = null;
    let temporizadorDesvanecer = null;


    // ===================================
    // APLICAR COLORES
    // ===================================

    function aplicarColores(universo) {

        portalPantalla.style.setProperty(
            "--portal-primario",
            universo.primario
        );

        portalPantalla.style.setProperty(
            "--portal-secundario",
            universo.secundario
        );

        escenaUniverso.style.setProperty(
            "--portal-primario",
            universo.primario
        );

        escenaUniverso.style.setProperty(
            "--portal-secundario",
            universo.secundario
        );
    }


// ===================================
// ABRIR PORTAL
// ===================================

function abrirPortal() {

    if (viajando) {
        return;
    }

    viajando = true;

    const universo = universos[universoActual];

    aplicarColores(universo);

    pantallaInicio.classList.add("oculto");

    escenaUniverso.classList.add("oculto");
    escenaUniverso.classList.remove("aparecer");

    pantallaFinal.classList.add("oculto");

    portalPantalla.classList.remove("oculto");
    portalPantalla.classList.remove("desvanecer");

    // FRASES DE CADA PORTAL
    const frasesPortales = [
        "Nuestro primer destino es~",
        "Seguimos con!...",
        "Nuestra proxima parada:",
        "Nos revelamos nuestros secretos",
        "Luchamos lado a lado",
        "Y regresando ligeramente en el tiempo~",
        "Como no puede faltar, beso gay! >:3",
        "Siempre haces grandes hazañas",
        "Tener los pies en la tierra tambien es bueno",
        "Mención honorifica!",
        "En todos los universos~",
        "Paises hornys desde luego :>",
        "Y por supuesto, no puede faltar!..."
    ];

    mensajePortal.textContent =
        frasesPortales[universoActual] || "Viajando a otro universo...";

    temporizadorPortal = setTimeout(() => {

        portalPantalla.classList.add("desvanecer");

        temporizadorDesvanecer = setTimeout(() => {

            portalPantalla.classList.add("oculto");

            mostrarUniverso();

            viajando = false;

        }, 850);

    }, 2000);
}

// ===================================
// MOSTRAR UNIVERSO
// ===================================

function mostrarUniverso() {

    const universo = universos[universoActual];

    aplicarColores(universo);

    nombreUniverso.textContent = universo.nombre;

    // FRASE DE CADA UNIVERSO
    const frasesUniversos = [
        "Donde todo comenzo, el Ozzarolli!",
        "Asi es! Spamtenna! Que cursis se ven, ush",
        "Exploramos un nuevo mundo juntas",
        "Porque confiamos plenamente una en la otra",
        "Eres admirable, increible y siempre me asombras como Maria a Manolo",
        "Te protegere, porque alguien tiene que cuidar ese corazoncito de chocolate",
        "Sol y Luna, bebe, este par es adorable! ><",
        "Y tu auto superacion, cada vez, me deja sin palabras",
        "Y estar contigo en el pastito, viendo el cielo, es el mejor paisaje que puedo apreciar",
        "Los chamaquitos! Necesitaba meterlos! Vale?",
        "Siempre estare para molestarte, porque amo la idea de siempre estar a tu lado, apoyarte y hacerte feliz",
        "Estos gay's podrian ser facilmente nosotros, dos tontos enamorados...idiotas! Declarence!!!",
        "Tu Reina, junto a su caballero mas fiel, ante el amor de su vida, tu♥"
    ];

    fraseUniverso.textContent = frasesUniversos[universoActual] || "";

    imagenUniverso.onerror = () => {

        console.error(
            "No se pudo cargar la imagen: assets/universos/" +
            universo.imagen
        );

        imagenUniverso.alt =
            "No se pudo cargar la imagen de " +
            universo.nombre;
    };

    imagenUniverso.src =
        "assets/universos/" + universo.imagen;

    imagenUniverso.alt = universo.nombre;

    continuarUniverso.textContent =
        universoActual === universos.length - 1
            ? "Finalizar"
            : "Pa' delante";

    escenaUniverso.classList.remove("aparecer");
    escenaUniverso.classList.remove("oculto");

    void escenaUniverso.offsetWidth;

    escenaUniverso.classList.add("aparecer");
}
// ===================================
// PORTAL ARCOÍRIS DE TRANSICIÓN FINAL
// ===================================

function mostrarPortalArcoiris() {

    viajando = true;

    escenaUniverso.classList.add("oculto");
    escenaUniverso.classList.remove("aparecer");

    pantallaInicio.classList.add("oculto");
    pantallaFinal.classList.add("oculto");

    portalPantalla.classList.remove("oculto");
    portalPantalla.classList.remove("desvanecer");

    // Activar los colores del arcoíris
    portalPantalla.classList.add("portal-arcoiris");

    mensajePortal.textContent = "Pero aunque todo esto es hermoso, no podemos olvidar...";

    temporizadorPortal = setTimeout(() => {

        portalPantalla.classList.add("desvanecer");

        temporizadorDesvanecer = setTimeout(() => {

            portalPantalla.classList.add("oculto");
            portalPantalla.classList.remove("desvanecer");
            portalPantalla.classList.remove("portal-arcoiris");

            mostrarPantallaFinal();

            viajando = false;

        }, 1200);

    }, 3000);
}

// ===================================
// PANTALLA FINAL
// ===================================

function mostrarPantallaFinal() {

    escenaUniverso.classList.add("oculto");
    escenaUniverso.classList.remove("aparecer");

    portalPantalla.classList.add("oculto");
    portalPantalla.classList.remove("desvanecer");

    pantallaInicio.classList.add("oculto");

    pantallaFinal.classList.remove("oculto");
}
   // ===================================
// AVANZAR UNIVERSO
// ===================================

function avanzarUniverso() {

    if (viajando) {
        return;
    }

    // Al terminar el último universo,
    // mostrar el portal arcoíris.
    if (universoActual === universos.length - 1) {

        mostrarPortalArcoiris();

        return;
    }

    universoActual++;

    abrirPortal();
}

// ===================================
// RETROCEDER UNIVERSO
// ===================================

function retrocederUniversoAnterior() {

    if (universoActual > 0) {
        universoActual--;
        abrirPortal();
    }

}
// ===================================
// REGRESAR AL INICIO
// ===================================

function regresarAlInicio() {

    // Cancelar cualquier transición pendiente
    clearTimeout(temporizadorPortal);
    clearTimeout(temporizadorDesvanecer);

    viajando = false;
    universoActual = 0;

    // Ocultar el portal
    portalPantalla.classList.add("oculto");
    portalPantalla.classList.remove("desvanecer");
    portalPantalla.classList.remove("portal-arcoiris");

    // Ocultar los universos
    escenaUniverso.classList.add("oculto");
    escenaUniverso.classList.remove("aparecer");

    // Ocultar pantalla final
    pantallaFinal.classList.add("oculto");

    // Mostrar pantalla inicial
    pantallaInicio.classList.remove("oculto");

    console.log("Regresando al inicio correctamente.");
}


    // ===================================
    // BOTONES
    // ===================================

    boton.addEventListener("click", () => {

        if (viajando) {
            return;
        }

        universoActual = 0;

        console.log("Comenzando el recorrido...");

        abrirPortal();
    });

    continuarUniverso.addEventListener(
        "click",
        avanzarUniverso
    );

    retrocederUniverso.addEventListener(
    "click",
    retrocederUniversoAnterior
    );
    volverInicio.addEventListener("click", (evento) => {

    evento.stopPropagation();

    console.log("¡Se pulsó VOLVER AL INICIO!");

    regresarAlInicio();

    });


    // ===================================
    // CONFIRMACIÓN
    // ===================================

    console.log("Animación cargada correctamente.");

    console.log(
        "Universos disponibles: " + universos.length
    );

});
