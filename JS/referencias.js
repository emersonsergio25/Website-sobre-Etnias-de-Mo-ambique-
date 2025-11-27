// referencias.js - Atualizado para responsividade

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
        function atualizarVisibilidadeBotao() {
            if (window.pageYOffset > 300) {
                botaoVoltar.style.display = 'block';
            } else {
                botaoVoltar.style.display = 'none';
            }
        }
        
        // Ajustar posição para mobile
        function ajustarBotaoVoltar() {
            const largura = window.innerWidth;
            
            if (largura <= 360) {
                botaoVoltar.style.left = '70%';
                botaoVoltar.style.fontSize = '20px';
                botaoVoltar.style.top = '300px';
            } else if (largura <= 576) {
                botaoVoltar.style.left = '75%';
                botaoVoltar.style.fontSize = '25px';
                botaoVoltar.style.top = '350px';
            } else if (largura <= 768) {
                botaoVoltar.style.left = '80%';
                botaoVoltar.style.fontSize = '30px';
                botaoVoltar.style.top = '400px';
            } else if (largura <= 1024) {
                botaoVoltar.style.left = '85%';
                botaoVoltar.style.fontSize = '35px';
                botaoVoltar.style.top = '450px';
            } else {
                botaoVoltar.style.left = '1150px';
                botaoVoltar.style.fontSize = '40px';
                botaoVoltar.style.top = '480px';
            }
        }
        
        // Configurar eventos
        window.addEventListener('scroll', atualizarVisibilidadeBotao);
        window.addEventListener('resize', ajustarBotaoVoltar);
        
        // Inicializar
        atualizarVisibilidadeBotao();
        ajustarBotaoVoltar();
        botaoVoltar.style.display = 'none';
        
        // Melhorar experiência touch para links
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            link.style.webkitTapHighlightColor = 'transparent';
        });
    }
    
    // Melhorar formulário de contato para mobile
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Prevenir comportamento padrão para demonstração
            e.preventDefault();
            
            // Feedback visual para mobile
            const button = this.querySelector('button');
            if (button) {
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
            }
        });
    });
});

// Fallback para o botão voltar
if (document.getElementById("voltar")) {
    document.getElementById("voltar").onclick = function(){
        window.scrollTo({top: 0, behavior: 'smooth'});
    };
}