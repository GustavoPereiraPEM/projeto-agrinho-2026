document.addEventListener('DOMContentLoaded', () => {

    // --- Menu Mobile Hamburguer ---
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Alterna o ícone entre barras e "X" caso use FontAwesome mudando a classe
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Fecha o menu mobile ao clicar em qualquer link dele
    const menuLinks = document.querySelectorAll('.nav-menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Validação/Envio do Formulário de Contato ---
    const form = document.getElementById('form-contato');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        // Captura os valores
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        // Validação simples (HTML5 já valida a maioria, aqui é um reforço)
        if (nome && email && mensagem) {
            // Simulando um envio de formulário com sucesso
            alert(`Obrigado pelo contato, ${nome}! Sua mensagem sobre o Agrinho foi enviada com sucesso.`);
            form.reset(); // Limpa os campos do formulário
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
});
