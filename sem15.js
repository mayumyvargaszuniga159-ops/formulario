document.getElementById("miFormulario").addEventListener("submit", function(event){

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let mensaje = document.getElementById("mensaje");

    if(nombre === "" || correo === "" || telefono === ""){
        mensaje.innerHTML = "Todos los campos son obligatorios";
        mensaje.style.color = "red";
        return;
    }

    if(!/^\d{9}$/.test(telefono)){
        mensaje.innerHTML = "El teléfono debe contener exactamente 9 números";
        mensaje.style.color = "red";
        return;
    }

    mensaje.innerHTML = "Formulario enviado correctamente";
    mensaje.style.color = "green";
});