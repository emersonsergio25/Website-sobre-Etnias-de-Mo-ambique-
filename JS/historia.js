// historia.js - Corrigido

document.addEventListener('DOMContentLoaded', function() {
    var botaoVoltar = document.getElementById("voltar");
    
    if (botaoVoltar) {
        // Função para rolar suavemente para o topo
        function scrollParaTopo() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
        
        // Adicionar evento de clique
        botaoVoltar.addEventListener('click', scrollParaTopo);
        
        // Adicionar suporte para touch (sem preventDefault no touchstart)
        botaoVoltar.addEventListener('touchstart', function(e) {
            // Não usar preventDefault() para não bloquear outros eventos
            this.classList.add('tocando');
        });
        
        botaoVoltar.addEventListener('touchend', function(e) {
            this.classList.remove('tocando');
            scrollParaTopo();
        });
        
        // Esconder/mostrar botão baseado na posição do scroll
        function atualizarVisibilidadeBotao() {
            if (window.pageYOffset > 300) {
                botaoVoltar.style.display = 'block';
            } else {
                botaoVoltar.style.display = 'none';
            }
        }
        
        // Ajustar posição do botão baseado no tamanho da tela
        function ajustarBotaoVoltar() {
            var larguraTela = window.innerWidth;
            
            if (larguraTela <= 360) {
                botaoVoltar.style.left = '70%';
                botaoVoltar.style.fontSize = '20px';
                botaoVoltar.style.top = '300px';
            } else if (larguraTela <= 576) {
                botaoVoltar.style.left = '75%';
                botaoVoltar.style.fontSize = '25px';
                botaoVoltar.style.top = '350px';
            } else if (larguraTela <= 768) {
                botaoVoltar.style.left = '80%';
                botaoVoltar.style.fontSize = '30px';
                botaoVoltar.style.top = '400px';
            } else if (larguraTela <= 1024) {
                botaoVoltar.style.left = '85%';
                botaoVoltar.style.fontSize = '35px';
                botaoVoltar.style.top = '450px';
            } else {
                botaoVoltar.style.left = '1150px';
                botaoVoltar.style.fontSize = '40px';
                botaoVoltar.style.top = '480px';
            }
        }
        
        // Adicionar estilos básicos para o estado de toque
        var style = document.createElement('style');
        style.textContent = `
            #voltar.tocando {
                transform: scale(0.95);
                opacity: 0.8;
                transition: transform 0.1s, opacity 0.1s;
            }
        `;
        document.head.appendChild(style);
        
        // Configurar eventos
        window.addEventListener('scroll', atualizarVisibilidadeBotao);
        window.addEventListener('resize', ajustarBotaoVoltar);
        
        // Inicializar
        atualizarVisibilidadeBotao();
        ajustarBotaoVoltar();
        botaoVoltar.style.display = 'none'; // Inicialmente escondido
    }
    
    // Melhorar experiência touch para links do menu (opcional)
    try {
        var menuLinks = document.querySelectorAll('.links-li a, .ul-sticky li a');
        menuLinks.forEach(function(link) {
            link.addEventListener('touchstart', function() {
                this.style.transition = 'transform 0.1s';
                this.style.transform = 'scale(0.95)';
            });
            
            link.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
            
            link.addEventListener('touchcancel', function() {
                this.style.transform = 'scale(1)';
            });
        });
    } catch (error) {
        console.log('Elementos do menu não encontrados:', error);
    }
    
    // Prevenir comportamento padrão de zoom em formulários no iOS
    var inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(function(input) {
        input.addEventListener('touchstart', function(e) {
            // Permitir o comportamento padrão para não interferir com o zoom
        });
    });
});

// Função alternativa caso o DOMContentLoaded já tenha ocorrido
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScript);
} else {
    initScript();
}

function initScript() {
    // Código de inicialização principal
    var botaoVoltar = document.getElementById("voltar");
    
    if (botaoVoltar && !botaoVoltar.hasAttribute('data-inicializado')) {
        botaoVoltar.setAttribute('data-inicializado', 'true');
        
        // Função simplificada para o botão voltar
        botaoVoltar.onclick = function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };
    }
}

// Fallback básico para o botão voltar
if (document.getElementById("voltar")) {
    document.getElementById("voltar").onclick = function(){
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
}