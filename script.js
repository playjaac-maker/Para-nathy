// Configuración exacta para el 14 de febrero de 2020
const fechaAniversario = new Date(2020, 1, 14, 0, 0); 

function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaAniversario;

    // Cálculos para convertir el tiempo
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Renderizado en la página web
    const relojElemento = document.getElementById('reloj');
    relojElemento.innerHTML = `${dias} días, ${horas}h ${minutos}m ${segundos}s`;
}

// Actualización en tiempo real cada segundo
actualizarContador();
setInterval(actualizarContador, 1000);

function revelarVideo() {
    const contenedor = document.getElementById('contenedor-video');
    const boton = document.getElementById('btn-video');
    const video = document.getElementById('miVideo');

    // Mostramos el contenedor
    contenedor.style.display = 'block';
    
    // Pequeño retraso para que la animación de aparecer (fade-in) se vea bien
    setTimeout(() => {
        contenedor.style.opacity = '1';
        // Hacemos que la página baje solita hasta el video
        contenedor.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    // Ocultamos el botón después de presionarlo (opcional)
    boton.style.display = 'none';
    
    // Si quieres que el video se reproduzca solo al aparecer, quita las barras de abajo:
    // video.play();
}