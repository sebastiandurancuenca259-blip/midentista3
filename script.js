// Menu Toggle para dispositivos móviles
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Cerrar menú al hacer clic en un enlace (en móviles)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });

    // --- SISTEMA DE CONTROL DE ACCESO (LOGIN) ---
    const loginSection = document.getElementById("login-section");
    const protectedContent = document.getElementById("protected-content");
    const loginForm = document.getElementById("loginForm");
    const btnLogout = document.getElementById("btnLogout");

    // Credenciales de prueba (Cámbialas aquí si deseas)
    const USER_CORRECTO = "user@dentista.com";
    const PASS_CORRECTA = "12345";

    function comprobarSesion() {
        if (sessionStorage.getItem("dentista_logueado") === "true") {
            if(loginSection) loginSection.style.display = "none";
            if(protectedContent) protectedContent.style.display = "block";
        } else {
            if(loginSection) loginSection.style.display = "block";
            if(protectedContent) protectedContent.style.display = "none";
        }
    }

    // Ejecutar comprobación al cargar la página
    comprobarSesion();

    // Manejar envío del Login
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const emailValue = document.getElementById("login-email").value;
            const passValue = document.getElementById("login-password").value;

            if (emailValue === USER_CORRECTO && passValue === PASS_CORRECTA) {
                sessionStorage.setItem("dentista_logueado", "true");
                comprobarSesion();
            } else {
                alert("Correo o contraseña incorrectos. Inténtalo de nuevo.");
            }
        });
    }

    // Manejar Cierre de Sesión
    if (btnLogout) {
        btnLogout.addEventListener("click", function () {
            sessionStorage.removeItem("dentista_logueado");
            comprobarSesion();
        });
    }
    // ---------------------------------------------
    
    // Formulario de reserva de citas (Estructura corregida y unificada)
    const appointmentForm = document.getElementById("appointmentForm");
    if (appointmentForm) {
        const nameInput = document.getElementById("name");
        const phoneInput = document.getElementById("phone");
        const dateInput = document.getElementById("date");
        const timeSelect = document.getElementById("time");
        const emailInput = document.getElementById("email");
        const treatmentSelect = document.getElementById("treatment");

        // 1. Bloquear números en el campo de Nombre (solo permite letras y espacios)
        nameInput.addEventListener("input", function () {
            this.value = this.value.replace(/[0-9]/g, "");
        });

        // 2. Bloquear letras en el campo Teléfono (solo permite números)
        phoneInput.addEventListener("input", function () {
            this.value = this.value.replace(/[^0-9]/g, "");
        });

        // 3. Validación de Horarios y Días (Sábados desde las 12:00 y Domingos)
        function verificarFechaYHora() {
            if (!dateInput.value) return true;

            const fechaSeleccionada = new Date(dateInput.value + 'T00:00:00');
            const diaSemana = fechaSeleccionada.getDay(); // 0 = Domingo, 6 = Sábado
            const horaSeleccionada = timeSelect.value;

            // Si es Domingo
            if (diaSemana === 0) {
                alert("La clínica permanece cerrada los domingos. Por favor, selecciona otro día.");
                dateInput.value = "";
                timeSelect.value = "";
                return false;
            }

            // Si es Sábado y ya seleccionó una hora
            if (diaSemana === 6 && horaSeleccionada) {
                const hora = parseInt(horaSeleccionada.split(":")[0], 10);
                if (hora >= 12) {
                    alert("Los sábados atendemos únicamente hasta las 12:00 PM. Por favor, elige una hora más temprana u otro día.");
                    timeSelect.value = "";
                    return false;
                }
            }
            return true;
        }

        // Escuchar cambios en fecha y hora para validar al instante
        dateInput.addEventListener("change", verificarFechaYHora);
        timeSelect.addEventListener("change", verificarFechaYHora);

        // Evento de envío del formulario
        appointmentForm.addEventListener('submit', function(e) {
            // Validar fecha y hora primero
            if (!verificarFechaYHora()) {
                e.preventDefault();
                return;
            }

            const name = nameInput.value;
            const email = emailInput.value;
            const phone = phoneInput.value;
            const date = dateInput.value;
            const time = timeSelect.value;
            const treatment = treatmentSelect.value;

            // Validación de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                e.preventDefault();
                alert('Por favor, ingrese un correo electrónico válido.');
                return;
            }
            
            // Si todo está correcto, procesar el envío (Evitamos recarga para la simulación)
            e.preventDefault();

            // Simulación de envío de formulario
            const formData = {
                name,
                email,
                phone,
                date,
                time,
                treatment,
                message: document.getElementById('message').value
            };
            
            console.log('Datos del formulario:', formData);
            
            // Mostrar mensaje de éxito
            alert('¡Gracias! Su cita ha sido reservada. Recibirá un correo de confirmación en breve.');
            
            // Limpiar formulario
            appointmentForm.reset();
        });
    }
    
    // Configurar fecha mínima en el campo de fecha (hoy)
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1;
        let dd = today.getDate();
        
        if (dd < 10) dd = '0' + dd;
        if (mm < 10) mm = '0' + mm;
        
        const formattedToday = yyyy + '-' + mm + '-' + dd;
        dateInput.min = formattedToday;
    }
    
    // Efecto de aparición al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    document.querySelectorAll('.service-card, .treatment-card, .benefit, .payment-card').forEach(el => {
        if(el) observer.observe(el);
    });
    
    // Agregar estilos para animaciones
    const style = document.createElement('style');
    style.textContent = `
        .service-card, .treatment-card, .benefit, .payment-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

// Cambiar número de WhatsApp con el número real de tu clínica
function updateWhatsAppNumber() {
    const whatsappNumber = "59178410535";
    
    // Actualizar todos los enlaces de WhatsApp
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.href = `https://wa.me/${whatsappNumber}`;
    });
}

// Llamar la función para actualizar números de WhatsApp
updateWhatsAppNumber();