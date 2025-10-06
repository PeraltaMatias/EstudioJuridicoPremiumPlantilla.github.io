// ====================================
// ESTUDIO LEGAL PREMIUM - SCRIPT.JS
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. PRELOADER Y CARGA INICIAL
    // ==========================================
    
    const preloader = document.getElementById('preloader');
    
    // Ocultar preloader después de cargar
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Inicializar animaciones después de ocultar preloader
            initializeAnimations();
        }, 1500);
    });

    // ==========================================
    // 2. NAVEGACIÓN Y SCROLL SUAVE
    // ==========================================
    
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileToggle = document.getElementById('mobileToggle');
    
    // Smooth scroll para navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Actualizar navegación activa
                updateActiveNavigation(targetId);
                
                // Cerrar menú móvil si está abierto
                closeMobileMenu();
            }
        });
    });

    // Efecto header al scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Cambiar apariencia del header
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Actualizar navegación activa basada en posición
        updateActiveNavigationOnScroll();
        
        lastScrollTop = scrollTop;
    });

    // Función para actualizar navegación activa
    function updateActiveNavigation(activeId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === activeId) {
                link.classList.add('active');
            }
        });
    }

    function updateActiveNavigationOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + header.offsetHeight + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos <= bottom) {
                updateActiveNavigation(`#${id}`);
            }
        });
    }

    // ==========================================
    // 3. MENÚ MÓVIL
    // ==========================================
    
    function closeMobileMenu() {
        // Implementar cierre de menú móvil
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
        }
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            // Toggle mobile menu
            this.classList.toggle('active');
            // Implementar lógica de menú móvil
        });
    }

    // ==========================================
    // 4. ESTADÍSTICAS ANIMADAS
    // ==========================================
    
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number[data-target]');
        
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };
        
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    animateCounter(entry.target, target);
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);
        
        statNumbers.forEach(stat => {
            statsObserver.observe(stat);
        });
    }

    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const suffix = target > 90 && target < 100 ? '%' : target === 25 ? '+' : '+';
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + (target > 90 && target < 100 ? '%' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        }
        
        updateCounter();
    }

    // ==========================================
    // 5. CALCULADORA DE HONORARIOS
    // ==========================================
    
    const serviceType = document.getElementById('serviceType');
    const hoursSlider = document.getElementById('hours');
    const hoursValue = document.getElementById('hoursValue');
    const complexityInputs = document.querySelectorAll('input[name="complexity"]');
    const baseAmount = document.getElementById('baseAmount');
    const complexityAmount = document.getElementById('complexityAmount');
    const totalAmount = document.getElementById('totalAmount');
    const requestQuoteBtn = document.getElementById('requestQuote');

    function updateCalculator() {
        if (!serviceType || !hoursSlider) return;
        
        const selectedService = serviceType.selectedOptions[0];
        const rate = selectedService ? parseFloat(selectedService.getAttribute('data-rate')) || 0 : 0;
        const hours = parseInt(hoursSlider.value);
        const complexityMultiplier = document.querySelector('input[name="complexity"]:checked')?.value || 1;
        
        const base = rate * hours;
        const complexity = base * (complexityMultiplier - 1);
        const total = base * complexityMultiplier;
        
        if (baseAmount) baseAmount.textContent = `$${base.toLocaleString()}`;
        if (complexityAmount) complexityAmount.textContent = `$${complexity.toLocaleString()}`;
        if (totalAmount) totalAmount.textContent = `$${total.toLocaleString()}`;
    }

    if (hoursSlider) {
        hoursSlider.addEventListener('input', function() {
            if (hoursValue) hoursValue.textContent = `${this.value} horas`;
            updateCalculator();
        });
    }

    if (serviceType) {
        serviceType.addEventListener('change', updateCalculator);
    }

    complexityInputs.forEach(input => {
        input.addEventListener('change', updateCalculator);
    });

    if (requestQuoteBtn) {
        requestQuoteBtn.addEventListener('click', function() {
            const total = totalAmount?.textContent || '$0';
            const service = serviceType?.selectedOptions[0]?.textContent || 'Servicio no especificado';
            const hours = hoursSlider?.value || '0';
            
            showNotification(
                `Cotización solicitada: ${service} - ${hours} horas - Total: ${total}. Le enviaremos una propuesta formal por email.`,
                'success'
            );
        });
    }

    // ==========================================
    // 6. BIBLIOTECA LEGAL - TABS
    // ==========================================
    
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remover clase active de todos los botones y contenidos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Agregar clase active al botón clickeado y su contenido
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ==========================================
    // 7. FORMULARIO DE CONTACTO
    // ==========================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Validación
            if (!validateContactForm(data)) {
                return;
            }
            
            // Mostrar loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            try {
                // Simular envío de email
                await sendEmail(data);
                
                showNotification(
                    '¡Gracias! Su consulta ha sido enviada exitosamente. Le responderemos dentro de las próximas 24 horas.',
                    'success'
                );
                
                this.reset();
                
            } catch (error) {
                showNotification(
                    'Hubo un error al enviar su consulta. Por favor, intente nuevamente o contáctenos por teléfono.',
                    'error'
                );
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    function validateContactForm(data) {
        const { name, email, phone, subject, message } = data;
        
        if (!name?.trim()) {
            showNotification('Por favor, ingrese su nombre completo.', 'error');
            return false;
        }
        
        if (!email?.trim() || !isValidEmail(email)) {
            showNotification('Por favor, ingrese un email válido.', 'error');
            return false;
        }
        
        if (!phone?.trim()) {
            showNotification('Por favor, ingrese su número de teléfono.', 'error');
            return false;
        }
        
        if (!subject) {
            showNotification('Por favor, seleccione un área legal.', 'error');
            return false;
        }
        
        if (!message?.trim() || message.trim().length < 10) {
            showNotification('Por favor, proporcione una descripción más detallada de su caso (mínimo 10 caracteres).', 'error');
            return false;
        }
        
        return true;
    }

    async function sendEmail(data) {
        // Simular delay de envío
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Aquí integrarías con tu servicio de email preferido
        // Por ejemplo: EmailJS, SendGrid, etc.
        console.log('Datos del formulario:', data);
        
        // Para fines de demostración, siempre será exitoso
        return true;
    }

    // ==========================================
    // 8. MODAL DE CITAS
    // ==========================================
    
    const appointmentModal = document.getElementById('appointmentModal');
    const agendarCitaBtn = document.getElementById('agendarCita');
    const appointmentForm = document.getElementById('appointmentForm');
    const modalCloses = document.querySelectorAll('.modal-close');
    
    if (agendarCitaBtn) {
        agendarCitaBtn.addEventListener('click', function() {
            appointmentModal?.classList.add('active');
            document.body.classList.add('modal-open');
        });
    }
    
    modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.classList.remove('modal-open');
            }
        });
    });
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Validar fecha y hora
            const selectedDate = new Date(data.appointmentDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showNotification('Por favor, seleccione una fecha futura.', 'error');
                return;
            }
            
            showNotification(
                `¡Cita agendada exitosamente para el ${data.appointmentDate} a las ${data.appointmentTime}. Le enviaremos una confirmación por email.`,
                'success'
            );
            
            this.reset();
            appointmentModal.classList.remove('active');
            document.body.classList.remove('modal-open');
        });
    }

    document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // CHATBOT COMPLETO Y FUNCIONAL
    // ==========================================
    
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');
    
    // Respuestas automáticas del bot
    const legalResponses = {
        'hola': '¡Hola! Soy su asistente legal virtual. ¿En qué área del derecho necesita ayuda?',
        'hello': '¡Hello! I am your virtual legal assistant. How can I help you today?',
        'buenos dias': '¡Buenos días! ¿En qué puedo asistirle hoy?',
        'buenas tardes': '¡Buenas tardes! ¿Cómo puedo ayudarle?',
        'divorcio': 'Para casos de divorcio, manejamos divorcios por mutuo acuerdo y contenciosos. ¿Necesita información sobre el proceso o desea agendar una consulta?',
        'laboral': 'En derecho laboral podemos ayudarlo con despidos, accidentes laborales, y reclamos salariales. ¿Cuál es su situación específica?',
        'penal': 'Para casos penales, ofrecemos defensa especializada. Es importante actuar rápido. ¿Necesita asesoramiento urgente?',
        'civil': 'En derecho civil manejamos contratos, responsabilidad civil, y daños. ¿Qué tipo de caso civil tiene?',
        'familia': 'En derecho de familia tratamos divorcios, custodia, adopciones y herencias. ¿Qué necesita consultar?',
        'corporativo': 'Para derecho corporativo ayudamos con constitución de empresas, contratos comerciales y fusiones. ¿Qué tipo de asesoramiento empresarial necesita?',
        'consulta': 'Puede agendar una consulta gratuita llamando al +54 9 11 4567-8900 o completando nuestro formulario de contacto.',
        'horarios': 'Nuestros horarios de atención son de Lunes a Viernes de 9:00 a 18:00 hs.',
        'precio': 'Los honorarios varían según el caso. Use nuestra calculadora de honorarios o solicite una cotización personalizada.',
        'costo': 'Los costos dependen de la complejidad del caso. Ofrecemos consulta inicial gratuita para evaluar su situación.',
        'ubicacion': 'Estamos ubicados en Av. Corrientes 1234, Piso 5, CABA. ¿Necesita indicaciones?',
        'direccion': 'Nuestra dirección es Av. Corrientes 1234, Piso 5, Ciudad Autónoma de Buenos Aires.',
        'telefono': 'Puede llamarnos al +54 9 11 4567-8900 o para emergencias al +54 9 11 1234-5678.',
        'email': 'Nuestro email es consultas@estudiogonzalez.com. Le respondemos en menos de 24 horas.',
        'whatsapp': 'Puede contactarnos por WhatsApp al +54 9 11 4567-8900 para consultas rápidas.',
        'emergencia': 'Para emergencias legales llame al +54 9 11 1234-5678. Atendemos urgencias 24/7.',
        'gracias': '¡De nada! Estoy aquí para ayudarlo. ¿Hay algo más en lo que pueda asistirle?',
        'chau': 'Ha sido un placer ayudarlo. Si necesita más información, no dude en contactarnos. ¡Hasta luego!',
        'adiós': 'Que tenga un buen día. Estamos aquí cuando nos necesite.',
        'urgente': 'Para casos urgentes, llame inmediatamente al +54 9 11 1234-5678. Es nuestra línea de emergencias 24/7.'
    };
    
    console.log('Chatbot elements:', {
        chatToggle: !!chatToggle,
        chatWindow: !!chatWindow,
        chatClose: !!chatClose,
        chatInput: !!chatInput,
        chatSend: !!chatSend,
        chatMessages: !!chatMessages
    });
    
    // Toggle chatbot
    if (chatToggle) {
        chatToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Chat toggle clicked');
            
            const isOpen = chatWindow.classList.contains('active');
            
            if (isOpen) {
                closeChatbot();
            } else {
                openChatbot();
            }
        });
    } else {
        console.error('ChatToggle element not found');
    }
    
    // Cerrar chatbot
    if (chatClose) {
        chatClose.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeChatbot();
        });
    }
    
    // Enviar mensaje
    function sendMessage() {
        if (!chatInput) return;
        
        const message = chatInput.value.trim();
        if (!message) return;
        
        console.log('Sending message:', message);
        
        // Agregar mensaje del usuario
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simular typing del bot
        setTimeout(() => {
            const response = getBotResponse(message.toLowerCase());
            addChatMessage(response, 'bot');
        }, 1000);
    }
    
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Funciones auxiliares
    function openChatbot() {
        if (!chatWindow) return;
        
        console.log('Opening chatbot');
        chatWindow.classList.add('active');
        
        // En mobile, prevenir scroll del body
        if (window.innerWidth <= 768) {
            document.body.style.overflow = 'hidden';
        }
        
        // Focus en input después de animación
        setTimeout(() => {
            if (chatInput) {
                chatInput.focus();
            }
        }, 300);
        
        // Agregar mensaje de bienvenida si no hay mensajes
        if (chatMessages && chatMessages.children.length === 1) {
            setTimeout(() => {
                addChatMessage('¿En qué área legal necesita ayuda? Puedo informarle sobre derecho civil, penal, laboral, de familia o corporativo.', 'bot');
            }, 1500);
        }
    }
    
    function closeChatbot() {
        if (!chatWindow) return;
        
        console.log('Closing chatbot');
        chatWindow.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function addChatMessage(message, sender) {
        if (!chatMessages) {
            console.error('ChatMessages element not found');
            return;
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `${sender}-message`;
        messageDiv.textContent = message;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        console.log(`Added ${sender} message:`, message);
    }
    
    function getBotResponse(message) {
        console.log('Getting bot response for:', message);
        
        // Buscar palabras clave en el mensaje
        for (const [key, response] of Object.entries(legalResponses)) {
            if (message.includes(key)) {
                return response;
            }
        }
        
        // Respuestas por categorías
        if (message.includes('precio') || message.includes('costo') || message.includes('honorario')) {
            return 'Los honorarios varían según la complejidad del caso. Puede usar nuestra calculadora de honorarios en la página o solicitar una cotización personalizada. La consulta inicial es gratuita.';
        }
        
        if (message.includes('hora') || message.includes('horario') || message.includes('atencion')) {
            return 'Atendemos de Lunes a Viernes de 9:00 a 18:00 hs. Para emergencias, tenemos línea 24/7 al +54 9 11 1234-5678.';
        }
        
        if (message.includes('contacto') || message.includes('numero') || message.includes('telefono')) {
            return 'Puede contactarnos por teléfono: +54 9 11 4567-8900, WhatsApp mismo número, o email: consultas@estudiogonzalez.com';
        }
        
        if (message.includes('donde') || message.includes('ubicación') || message.includes('dirección')) {
            return 'Estamos ubicados en Av. Corrientes 1234, Piso 5, Ciudad Autónoma de Buenos Aires. ¿Necesita indicaciones para llegar?';
        }
        
        if (message.includes('cita') || message.includes('turno') || message.includes('reunion')) {
            return 'Puede agendar una cita usando el botón "Agendar" en la página o llamando al +54 9 11 4567-8900. La primera consulta es gratuita.';
        }
        
        // Respuesta por defecto
        return 'Entiendo su consulta. Para brindarle una respuesta precisa y personalizada, le recomiendo agendar una consulta gratuita con uno de nuestros abogados especializados. Puede hacerlo llamando al +54 9 11 4567-8900 o completando el formulario de contacto.';
    }
    
    // Cerrar chatbot al hacer click fuera (solo desktop)
    document.addEventListener('click', function(e) {
        if (window.innerWidth > 768 && chatWindow && chatWindow.classList.contains('active')) {
            if (!chatWindow.contains(e.target) && !chatToggle.contains(e.target)) {
                closeChatbot();
            }
        }
    });
    
    // Cerrar con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && chatWindow && chatWindow.classList.contains('active')) {
            closeChatbot();
        }
    });
    
    // Ajustar posición en resize
    function adjustChatbotPosition() {
        const chatbot = document.getElementById('chatbot');
        if (!chatbot) return;
        
        if (window.innerWidth <= 480) {
            chatbot.style.right = '10px';
            chatbot.style.bottom = '10px';
        } else if (window.innerWidth <= 768) {
            chatbot.style.right = '15px';
            chatbot.style.bottom = '15px';
        } else {
            chatbot.style.right = '20px';
            chatbot.style.bottom = '20px';
        }
    }
    
    adjustChatbotPosition();
    window.addEventListener('resize', adjustChatbotPosition);
    
    console.log('🤖 Chatbot initialized successfully');
    
    // Test del chatbot después de 3 segundos
    setTimeout(() => {
        if (chatToggle && chatWindow) {
            console.log('✅ Chatbot is ready and functional');
        } else {
            console.error('❌ Chatbot elements missing');
        }
    }, 3000);
});

    // ==========================================
    // 10. SISTEMA DE NOTIFICACIONES
    // ==========================================
    
    function showNotification(message, type = 'info', duration = 5000) {
        // Remover notificación existente
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: '✓',
            error: '⚠',
            info: 'ℹ',
            warning: '⚡'
        };
        
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${icons[type] || icons.info}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Estilos CSS en JavaScript para mayor control
        const styles = {
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '10000',
            minWidth: '320px',
            maxWidth: '500px',
            padding: '16px 20px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            transform: 'translateX(400px)',
            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            fontFamily: 'var(--font-primary)',
            fontSize: '14px',
            lineHeight: '1.4'
        };
        
        const colors = {
            success: { bg: '#059669', color: '#ffffff' },
            error: { bg: '#DC2626', color: '#ffffff' },
            info: { bg: '#2563EB', color: '#ffffff' },
            warning: { bg: '#D97706', color: '#ffffff' }
        };
        
        Object.assign(notification.style, styles, colors[type]);
        
        // Estilos para el contenido
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: flex-start;
            gap: 12px;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: inherit;
            font-size: 18px;
            cursor: pointer;
            padding: 0;
            margin-left: auto;
            opacity: 0.8;
            transition: opacity 0.2s;
        `;
        
        closeBtn.addEventListener('mouseover', () => closeBtn.style.opacity = '1');
        closeBtn.addEventListener('mouseout', () => closeBtn.style.opacity = '0.8');
        
        document.body.appendChild(notification);
        
        // Animar entrada
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });
        
        // Auto-remove
        const autoRemove = setTimeout(() => {
            removeNotification(notification);
        }, duration);
        
        // Manual close
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            removeNotification(notification);
        });
        
        return notification;
    }
    
    function removeNotification(notification) {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 400);
    }

    // ==========================================
    // 11. UTILIDADES Y HELPERS
    // ==========================================
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function initializeAnimations() {
        // Inicializar contadores animados
        animateStats();
        
        // Inicializar efectos parallax suaves
        initParallax();
        
        // Mostrar elementos con animación
        const animatedElements = document.querySelectorAll('[data-aos]');
        animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }
    
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.floating-element');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach((element, index) => {
                const speed = element.getAttribute('data-speed') || 1;
                const yPos = -(scrolled * speed * 0.1);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        });
    }

    // ==========================================
    // 12. FUNCIONALIDADES ADICIONALES
    // ==========================================
    
    // WhatsApp flotante
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const message = encodeURIComponent('Hola, me interesa obtener más información sobre sus servicios legales.');
            const phone = '5491145678900';
            window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        });
    }
    
    // Consulta rápida
    const consultaRapidaBtn = document.getElementById('consultaRapida');
    if (consultaRapidaBtn) {
        consultaRapidaBtn.addEventListener('click', function() {
            chatWindow?.classList.add('active');
            chatInput?.focus();
        });
    }
    
    // Botones CTA del hero
    const ctaMain = document.querySelector('.cta-main');
    if (ctaMain) {
        ctaMain.addEventListener('click', function() {
            const contactSection = document.querySelector('#contacto');
            if (contactSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Modal backdrop click to close
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.classList.remove('modal-open');
            }
            
            if (chatWindow?.classList.contains('active')) {
                chatWindow.classList.remove('active');
            }
        }
    });

    // ==========================================
    // 13. INICIALIZACIÓN FINAL
    // ==========================================
    
    // Mensaje de bienvenida en consola
    console.log(`
    🏛️ ESTUDIO LEGAL PREMIUM
    ═══════════════════════════════════
    ✅ Sistema cargado exitosamente
    📧 Email: consultas@estudiogonzalez.com  
    📱 WhatsApp: +54 9 11 4567-8900
    🌐 Sitio web premium activado
    ═══════════════════════════════════
    `);
    
    // Inicializar calculadora por defecto
    setTimeout(updateCalculator, 100);
    
    // Mostrar notificación de bienvenida (opcional)
    setTimeout(() => {
        showNotification(
            '¡Bienvenido! Explore nuestros servicios legales premium y no dude en contactarnos.',
            'info',
            3000
        );
    }, 3000);
    
});

// ==========================================
// FUNCIONES GLOBALES
// ==========================================

// Función para contacto directo desde cualquier parte
window.contactarDirecto = function(area = 'general') {
    const areas = {
        civil: 'Derecho Civil',
        penal: 'Derecho Penal', 
        laboral: 'Derecho Laboral',
        familia: 'Derecho de Familia',
        corporativo: 'Derecho Corporativo'
    };
    
    const areaText = areas[area] || 'Consulta General';
    const message = `Hola, me interesa obtener información sobre ${areaText}.`;
    const phone = '5491145678900';
    
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
};

// Función para agendar cita rápida
window.agendarCitaRapida = function() {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    }
};

// Función para abrir chat
window.abrirChat = function() {
    const chatWindow = document.getElementById('chatWindow');
    if (chatWindow) {
        chatWindow.classList.add('active');
        const chatInput = document.getElementById('chatInput');
        if (chatInput) chatInput.focus();
    }
};
// ==========================================
// SISTEMA DE NOTIFICACIONES MEJORADO
// ==========================================

function showNotification(message, type = 'info', duration = 6000) {
    // Crear contenedor de notificaciones si no existe
    let container = document.getElementById('notifications');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notifications';
        container.className = 'notifications';
        document.body.appendChild(container);
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: '✓',
        error: '⚠',
        info: 'ℹ',
        warning: '⚡'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type] || icons.info}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    container.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-remove
    const autoRemove = setTimeout(() => {
        removeNotification(notification);
    }, duration);
    
    // Manual close
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemove);
        removeNotification(notification);
    });
    
    return notification;
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(500px) rotateY(90deg)';
    notification.style.opacity = '0';
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 400);
}

// Mejorar el envío de formularios con estados de carga
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Validación
        if (!validateContactForm(data)) {
            return;
        }
        
        // Mostrar estado de carga
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            // Simular envío de email
            await sendEmail(data);
            
            showNotification(
                `¡Gracias ${data.name}! Su consulta sobre ${data.subject} ha sido enviada exitosamente. Le responderemos dentro de las próximas 24 horas a ${data.email}.`,
                'success',
                8000
            );
            
            this.reset();
            
        } catch (error) {
            showNotification(
                'Hubo un error al enviar su consulta. Por favor, intente nuevamente o contáctenos directamente por teléfono al +54 9 11 4567-8900.',
                'error',
                7000
            );
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}
// ==========================================
// MENÚ MÓVIL CORREGIDO
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const header = document.getElementById('header');
    const nav = document.querySelector('.nav');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menú móvil
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Toggle clases
            this.classList.toggle('active');
            nav.classList.toggle('mobile-open');
            
            // Prevenir scroll del body cuando el menú está abierto
            if (nav.classList.contains('mobile-open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Cerrar menú al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                nav.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const isClickInsideNav = nav.contains(e.target);
            const isClickOnToggle = mobileToggle.contains(e.target);
            
            if (!isClickInsideNav && !isClickOnToggle && nav.classList.contains('mobile-open')) {
                nav.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // Cerrar menú al cambiar orientación
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            if (nav.classList.contains('mobile-open')) {
                nav.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        }, 100);
    });

    // Cerrar menú al redimensionar ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            nav.classList.remove('mobile-open');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ==========================================
    // CHATBOT MOBILE FIXES
    // ==========================================
    
    const chatbot = document.getElementById('chatbot');
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    
    // Mejorar posicionamiento del chatbot en mobile
    function adjustChatbotPosition() {
        if (window.innerWidth <= 768) {
            // Asegurar que el chatbot esté visible
            if (chatbot) {
                chatbot.style.right = '15px';
                chatbot.style.bottom = '15px';
            }
        } else {
            if (chatbot) {
                chatbot.style.right = '20px';
                chatbot.style.bottom = '20px';
            }
        }
    }
    
    // Ajustar posición al cargar y redimensionar
    adjustChatbotPosition();
    window.addEventListener('resize', adjustChatbotPosition);
    
    // Toggle chatbot con mejoras mobile
    if (chatToggle) {
        chatToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isOpen = chatWindow.classList.contains('active');
            
            if (isOpen) {
                chatWindow.classList.remove('active');
                document.body.style.overflow = '';
            } else {
                chatWindow.classList.add('active');
                
                // En mobile, prevenir scroll del body
                if (window.innerWidth <= 768) {
                    document.body.style.overflow = 'hidden';
                }
                
                // Focus en input después de un delay para animación
                setTimeout(() => {
                    const chatInput = document.getElementById('chatInput');
                    if (chatInput) chatInput.focus();
                }, 300);
            }
        });
    }
    
    // Cerrar chatbot
    if (chatClose) {
        chatClose.addEventListener('click', function() {
            chatWindow.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Cerrar chatbot al hacer click fuera (solo desktop)
    document.addEventListener('click', function(e) {
        if (window.innerWidth > 768 && chatWindow.classList.contains('active')) {
            if (!chatWindow.contains(e.target) && !chatToggle.contains(e.target)) {
                chatWindow.classList.remove('active');
            }
        }
    });

    // ==========================================
    // MEJORAS PARA TOUCH DEVICES
    // ==========================================
    
    // Mejorar experiencia táctil en botones
    const buttons = document.querySelectorAll('.btn, .tab-btn, .service-btn');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Mejorar experiencia táctil en cards
    const cards = document.querySelectorAll('.service-card, .team-member, .blog-card, .library-item');
    cards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // ==========================================
    // NOTIFICACIONES MOBILE
    // ==========================================
    
    function showNotification(message, type = 'info', duration = 6000) {
        // Crear contenedor si no existe
        let container = document.getElementById('notifications');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notifications';
            container.className = 'notifications';
            document.body.appendChild(container);
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: '✓',
            error: '⚠',
            info: 'ℹ',
            warning: '⚡'
        };
        
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${icons[type] || icons.info}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        container.appendChild(notification);
        
        // Animar entrada
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
        
        // Auto-remove
        const autoRemove = setTimeout(() => {
            removeNotification(notification);
        }, duration);
        
        // Manual close
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            removeNotification(notification);
        });
        
        // Touch support para cerrar
        notification.addEventListener('touchstart', function(e) {
            if (e.target === closeBtn) return;
            
            let startX = e.touches[0].clientX;
            
            const handleTouchMove = (e) => {
                let currentX = e.touches[0].clientX;
                let diffX = currentX - startX;
                
                if (diffX > 100) {
                    clearTimeout(autoRemove);
                    removeNotification(notification);
                    notification.removeEventListener('touchmove', handleTouchMove);
                }
            };
            
            notification.addEventListener('touchmove', handleTouchMove, { passive: true });
        });
        
        return notification;
    }
    
    function removeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }

    // ==========================================
    // VIEWPORT HEIGHT FIX PARA MOBILE
    // ==========================================
    
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', () => {
        setTimeout(setVH, 100);
    });

    // ==========================================
    // SMOOTH SCROLL MEJORADO PARA MOBILE
    // ==========================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const extraOffset = window.innerWidth <= 768 ? 20 : 0;
                const targetPosition = targetSection.offsetTop - headerHeight - extraOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil
                if (window.innerWidth <= 768) {
                    nav.classList.remove('mobile-open');
                    mobileToggle.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });
    
    console.log('🏛️ Mobile optimizations loaded successfully');
});
