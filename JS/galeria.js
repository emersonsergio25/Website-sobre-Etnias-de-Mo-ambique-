// galeria.js - Atualizado para responsividade

let currentIndex = 0;
let slideInterval;

function showSlide(index) {
    const slides = document.querySelector('.slides');
    const totalSlides = document.querySelectorAll('.slide').length;
    const slider = document.querySelector('.slider');
    const slideWidth = slider.offsetWidth;

    if (index >= totalSlides) {
        currentIndex = 0; 
    } else if (index < 0) {
        currentIndex = totalSlides - 1; 
    } else {
        currentIndex = index;
    }

    slides.style.transform = `translateX(-${currentIndex * slideWidth}px)`; 
}

function startSlider() {
    // Parar intervalo existente
    if (slideInterval) {
        clearInterval(slideInterval);
    }
    
    // Iniciar novo intervalo
    slideInterval = setInterval(() => {
        showSlide(currentIndex + 1);
    }, 3000);
}

function handleResize() {
    showSlide(currentIndex); // Reajustar slide atual ao redimensionar
    startSlider(); // Reiniciar slider com novo timing se necessário
}

// Inicializar slider
document.addEventListener('DOMContentLoaded', function() {
    startSlider();
    
    // Reajustar ao redimensionar a janela
    window.addEventListener('resize', handleResize);
    
    // Pausar slider quando o usuário interagir
    const slider = document.querySelector('.slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => {
            if (slideInterval) {
                clearInterval(slideInterval);
            }
        });
        
        slider.addEventListener('mouseleave', startSlider);
        
        // Suporte para touch
        slider.addEventListener('touchstart', () => {
            if (slideInterval) {
                clearInterval(slideInterval);
            }
        });
        
        slider.addEventListener('touchend', startSlider);
    }
});

// Botão voltar com melhorias para mobile
document.addEventListener('DOMContentLoaded', function() {
    const botaoVoltar = document.getElementById("voltar");
    
    if (botaoVoltar) {
        function scrollParaTopo() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
        
        // Clique tradicional
        botaoVoltar.addEventListener('click', scrollParaTopo);
        
        // Suporte para touch
        botaoVoltar.addEventListener('touchend', function(e) {
            e.preventDefault();
            scrollParaTopo();
        });
        
        // Esconder/mostrar baseado na rolagem
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                botaoVoltar.style.display = 'block';
            } else {
                botaoVoltar.style.display = 'none';
            }
        });
        
        // Ajustar posição para mobile
        function ajustarBotaoVoltar() {
            if (window.innerWidth <= 576) {
                botaoVoltar.style.left = '75%';
                botaoVoltar.style.fontSize = '25px';
            } else if (window.innerWidth <= 768) {
                botaoVoltar.style.left = '80%';
                botaoVoltar.style.fontSize = '30px';
            } else if (window.innerWidth <= 1024) {
                botaoVoltar.style.left = '85%';
                botaoVoltar.style.fontSize = '35px';
            } else {
                botaoVoltar.style.left = '1150px';
                botaoVoltar.style.fontSize = '40px';
            }
        }
        
        ajustarBotaoVoltar();
        window.addEventListener('resize', ajustarBotaoVoltar);
        
        // Inicialmente escondido
        botaoVoltar.style.display = 'none';
    }
});

// Fallback para o botão voltar
if (document.getElementById("voltar")) {
    document.getElementById("voltar").onclick = function(){
        window.scrollTo({top: 0, behavior: 'smooth'});
    };
}