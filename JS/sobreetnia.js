document.getElementById("voltar").onclick = function(){
    window.scrollTo({top:0, behavior: 'smooth'});
};

// Melhoria para mobile: adicionar touch events
document.addEventListener('DOMContentLoaded', function() {
    var botaoVoltar = document.getElementById("voltar");
    
    if (botaoVoltar) {
        // Adicionar suporte para touch
        botaoVoltar.addEventListener('touchstart', function(e) {
            e.preventDefault();
            window.scrollTo({top:0, behavior: 'smooth'});
        });
        
        // Esconder/mostrar botão baseado na posição do scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                botaoVoltar.style.display = 'block';
            } else {
                botaoVoltar.style.display = 'none';
            }
        });
        
        // Inicialmente esconder o botão
        botaoVoltar.style.display = 'none';
    }
});