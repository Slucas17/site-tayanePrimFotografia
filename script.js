/*
 * TAYANE PRIM FOTOGRAFIA — SCRIPT PRINCIPAL
 * Este ficheiro reúne os comportamentos comuns a todas as páginas.
 *
 * Funcionalidades:
 * 1. Espera que o HTML esteja carregado antes de procurar elementos.
 * 2. Abre e fecha o menu de navegação em ecrãs pequenos.
 * 3. Fecha o menu depois de o visitante escolher uma página.
 * 4. Atualiza automaticamente o ano apresentado no rodapé.
 */

document.addEventListener("DOMContentLoaded", () => {
    /*
     * 1 — REFERÊNCIAS AOS ELEMENTOS
     * Procura o botão de menu e a navegação principal.
     * Se algum elemento não existir numa página, as funções seguintes
     * verificam essa situação antes de o utilizar.
     */
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    /*
     * 2 — ABRIR E FECHAR O MENU
     * O clique alterna a classe "open" na navegação.
     * O CSS utiliza essa classe para apresentar ou esconder o menu
     * na versão móvel. aria-expanded e aria-label melhoram a acessibilidade.
     */
    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Fechar menu" : "Abrir menu"
            );
        });

        /*
         * 3 — FECHAR O MENU APÓS A ESCOLHA DE UMA PÁGINA
         * Depois de clicar numa ligação do menu, remove "open" e repõe
         * o estado acessível do botão. A navegação segue normalmente.
         */
        navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Abrir menu");
            });
        });
    }

    /*
     * 4 — ATUALIZAÇÃO AUTOMÁTICA DO ANO
     * Procura o elemento com id="year" no rodapé e insere o ano atual.
     * Assim, o ano não precisa de ser alterado manualmente no HTML.
     */
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /*
     * 5 — IDENTIFICAR A PÁGINA ATUAL
     * Compara o nome do ficheiro aberto com os links do menu.
     * A ligação correspondente recebe "active", para a linha castanha
     * acompanhar automaticamente a página em que o visitante está.
     */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".main-nav a").forEach((link) => {
        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });

    /*
     * 6 — INDICADOR NOS ÍCONES SOCIAIS
     * Ao clicar num ícone, mantém a linha castanha nesse ícone durante
     * a interação. O hover e o foco também mostram o mesmo indicador.
     */
    document.querySelectorAll(".header-social a").forEach((socialLink) => {
        socialLink.addEventListener("click", () => {
            document.querySelectorAll(".header-social a").forEach((item) => {
                item.classList.remove("is-selected");
            });

            socialLink.classList.add("is-selected");
        });
    });

    /*
     * 7 — CRIAR O BOTÃO "VOLTAR AO TOPO"
     * O botão é criado por JavaScript em todas as páginas, sem precisar
     * de repetir o mesmo HTML em cada ficheiro.
     */
    const backToTop = document.createElement("button");
    backToTop.type = "button";
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Voltar ao topo da página");
    backToTop.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
                  stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Topo</span>
    `;
    document.body.appendChild(backToTop);

    /*
     * 8 — MOSTRAR O BOTÃO APENAS NO FINAL DA PÁGINA
     * Calcula a posição de scroll e compara com a altura total do documento.
     * O botão aparece quando o visitante chega aos últimos 80 píxeis.
     */
    const updateBackToTopVisibility = () => {
        const scrollPosition = window.scrollY + window.innerHeight;
        const pageHeight = document.documentElement.scrollHeight;
        const isNearBottom = scrollPosition >= pageHeight - 80;

        backToTop.classList.toggle("is-visible", isNearBottom);
    };

    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
    window.addEventListener("resize", updateBackToTopVisibility);
    updateBackToTopVisibility();

    /*
     * 9 — VOLTAR AO INÍCIO COM SCROLL SUAVE
     * Ao clicar no botão, a página regressa ao topo com uma transição suave.
     */
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth"
        });
    });


    /*
     * 10 — ATALHO FIXO PARA WHATSAPP
     * Cria um convite de contacto visível em todas as páginas.
     * O link abre diretamente a conversa com o número profissional.
     * O texto e o ícone mantêm-se acessíveis em desktop e dispositivos móveis.
     */
    if (!document.querySelector(".floating-whatsapp")) {
        const whatsappShortcut = document.createElement("a");
        whatsappShortcut.className = "floating-whatsapp";
        whatsappShortcut.href = "https://wa.me/351936624218?text=Ol%C3%A1%21%20Vim%20pelo%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20fotografia.";
        whatsappShortcut.target = "_blank";
        whatsappShortcut.rel = "noopener noreferrer";
        whatsappShortcut.setAttribute("aria-label", "Fale comigo pelo WhatsApp");
        whatsappShortcut.title = "Fale comigo pelo WhatsApp";
        whatsappShortcut.innerHTML = `
            <span class="floating-whatsapp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20.2 3.8A11.55 11.55 0 0 0 2 17.73L.5 23.5l5.9-1.55A11.55 11.55 0 0 0 20.2 3.8Z"
                          stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
                    <path d="M8.2 7.7c-.25.3-.7.8-.7 1.7s.7 2 1.6 3.1c1.2 1.4 2.8 2.5 4.4 3 .6.2 1.2.2 1.7-.1.4-.2.8-.8.9-1.2.1-.3.1-.5 0-.6-.1-.1-.3-.2-.6-.3l-1.8-.8c-.2-.1-.4-.1-.6.2l-.7.8c-.1.2-.3.2-.6.1-.4-.2-1.1-.5-1.8-1.2-.6-.5-1-1.2-1.2-1.5-.1-.2 0-.4.1-.5l.5-.6c.2-.2.2-.4.1-.6l-.8-1.8c-.1-.3-.3-.4-.6-.4h-.1Z"
                          fill="currentColor"/>
                </svg>
            </span>
            <span class="floating-whatsapp-label">Vamos conversar</span>
            <span class="floating-whatsapp-arrow" aria-hidden="true">↗</span>
        `;
        document.body.appendChild(whatsappShortcut);
    }

});
