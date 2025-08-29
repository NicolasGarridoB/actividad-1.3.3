function validarFormulario() {
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const mensaje = document.getElementById('mensaje');
    
    let camposVacios = [];
    
    if (!nombre.value.trim()) {
        camposVacios.push('Nombre');
        nombre.classList.add('is-invalid');
    } else {
        nombre.classList.remove('is-invalid');
        nombre.classList.add('is-valid');
    }
    
    if (!email.value.trim()) {
        camposVacios.push('Correo electrónico');
        email.classList.add('is-invalid');
    } else {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
    }
    
    if (!mensaje.value.trim()) {
        camposVacios.push('Mensaje');
        mensaje.classList.add('is-invalid');
    } else {
        mensaje.classList.remove('is-invalid');
        mensaje.classList.add('is-valid');
    }
    
    if (camposVacios.length > 0) {
        alert('Los siguientes campos están vacíos: ' + camposVacios.join(', '));
        return false;
    }
    
    alert('Formulario válido. ¡Mensaje enviado correctamente!');
    return true; 
}

document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.querySelector('form');
    
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); 
            validarFormulario();
        });
    }
});
  