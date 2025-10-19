document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Lógica para o Filtro do Portfólio (MANTIDO) ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-card'); 

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona 'active' ao botão clicado
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            // Filtra os cartões (Gameplay, Anúncio, Aleatório)
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // --- 2. Lógica para o Áudio de Fundo (NOVO) ---
    const audio = document.getElementById('background-audio');
    const audioToggle = document.getElementById('audio-toggle');
    const audioIcon = audioToggle.querySelector('i');

    audioToggle.addEventListener('click', () => {
        if (audio.paused) {
            // Tenta dar play no áudio
            audio.play().then(() => {
                // Se funcionar
                audioIcon.classList.remove('fa-volume-off');
                audioIcon.classList.add('fa-volume-up');
            }).catch(error => {
                // Se o navegador ainda bloquear o play (pode acontecer), 
                // pelo menos o ícone muda, mas o som não toca até que o 
                // usuário faça uma interação mais significativa.
                console.warn("Navegador bloqueou a reprodução automática. Tente clicar em outra área primeiro.");
                audioIcon.classList.remove('fa-volume-off');
                audioIcon.classList.add('fa-volume-up');
            });
        } else {
            // Pausa o áudio
            audio.pause();
            audioIcon.classList.remove('fa-volume-up');
            audioIcon.classList.add('fa-volume-off');
        }
    });
});