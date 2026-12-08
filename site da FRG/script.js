// =========================================================
// 1. CONFIGURAÇÃO RÁPIDA DA AGÊNCIA (EDITE APENAS AQUI)
// =========================================================
const CONFIG_AGENCIA = {
  nomeMarcaParte1: "Dev",
  nomeMarcaParte2: "FRG",
  whatsappNumero: "5511999999999", // DDI (55) + DDD + Número (apenas números)
  instagramUrl: "https://www.instagram.com/devfrg", // Link do Instagram da agência
  instagramUsuario: "@devfrg",
  emailContato: "contato@devfrg.com.br",
  valorSite1Pagina: 950,
  valorSite2Paginas: 1350,
  valorManutencao: 120,
  valorDominio: 65
};

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const nomeCompleto = `${CONFIG_AGENCIA.nomeMarcaParte1}${CONFIG_AGENCIA.nomeMarcaParte2}`;

  // =========================================================
  // 2. APLICAÇÃO DOS DADOS NO HTML (FUNCIONA EM TODAS AS PÁGINAS)
  // =========================================================
  const brandLogo = document.getElementById("brand-logo");
  if (brandLogo) {
    brandLogo.innerHTML = `${CONFIG_AGENCIA.nomeMarcaParte1}<span>${CONFIG_AGENCIA.nomeMarcaParte2}</span>`;
  }

  const footerBrand = document.getElementById("footer-brand");
  if (footerBrand) footerBrand.textContent = nomeCompleto;

  const footerEmail = document.getElementById("footer-email");
  if (footerEmail) footerEmail.textContent = CONFIG_AGENCIA.emailContato;

  const currentYear = document.getElementById("currentYear");
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  const heroInstaBtn = document.getElementById("heroInstaBtn");
  if (heroInstaBtn) heroInstaBtn.href = CONFIG_AGENCIA.instagramUrl;

  const footerInsta = document.getElementById("footerInstaLink");
  if (footerInsta) {
    footerInsta.href = CONFIG_AGENCIA.instagramUrl;
    footerInsta.textContent = `Instagram (${CONFIG_AGENCIA.instagramUsuario})`;
  }

  // Preços nos cards e no simulador (apenas na página inicial)
  if (document.getElementById("price-1page")) {
    document.getElementById("price-1page").textContent = formatarMoeda(CONFIG_AGENCIA.valorSite1Pagina);
    document.getElementById("price-2pages").textContent = formatarMoeda(CONFIG_AGENCIA.valorSite2Paginas);
    document.getElementById("price-maint").innerHTML = `${formatarMoeda(CONFIG_AGENCIA.valorManutencao)}<span>/mês</span>`;
    document.getElementById("calc-price-1p").textContent = formatarMoeda(CONFIG_AGENCIA.valorSite1Pagina);
    document.getElementById("calc-price-2p").textContent = formatarMoeda(CONFIG_AGENCIA.valorSite2Paginas);
    document.getElementById("calc-price-maint").textContent = `+ ${formatarMoeda(CONFIG_AGENCIA.valorManutencao)}/mês`;
    document.getElementById("calc-price-domain").textContent = `+ ${formatarMoeda(CONFIG_AGENCIA.valorDominio)}`;
  }

  // Configura todos os botões estáticos de WhatsApp
  document.querySelectorAll("[data-msg]").forEach((botao) => {
    const mensagem = encodeURIComponent(botao.getAttribute("data-msg"));
    botao.href = `https://wa.me/${CONFIG_AGENCIA.whatsappNumero}?text=${mensagem}`;
    botao.target = "_blank";
    botao.rel = "noopener noreferrer";
  });

  // =========================================================
  // 3. CALCULADORA INTERATIVA DE ORÇAMENTO
  // =========================================================
  const btnEnviarSimulacao = document.getElementById("btnEnviarSimulacao");
  if (btnEnviarSimulacao) {
    const radiosTipo = document.querySelectorAll('input[name="tipoSite"]');
    const optManutencao = document.getElementById("optManutencao");
    const optDominio = document.getElementById("optDominio");
    const summaryList = document.getElementById("summaryList");
    const totalUnicoEl = document.getElementById("totalUnico");
    const totalEntradaEl = document.getElementById("totalEntrada");
    const rowMensalEl = document.getElementById("rowMensal");
    const totalMensalEl = document.getElementById("totalMensal");

    function atualizarCalculadora() {
      const selecionado = document.querySelector('input[name="tipoSite"]:checked').value;
      const is2Pages = selecionado === "2pages";

      const valorBase = is2Pages ? CONFIG_AGENCIA.valorSite2Paginas : CONFIG_AGENCIA.valorSite1Pagina;
      const nomePlano = is2Pages ? "Site de 2 Páginas" : "Site de 1 Página";
      const valorExtraDominio = optDominio.checked ? CONFIG_AGENCIA.valorDominio : 0;
      const totalProjeto = valorBase + valorExtraDominio;
      const entrada = Math.round(totalProjeto / 2);

      const itens = [
        `${nomePlano} (Design Responsivo + WhatsApp)`,
        "Certificado de Segurança SSL e SEO Básico"
      ];

      if (optDominio.checked) {
        itens.push(`Registro e Configuração de Domínio .com.br (${formatarMoeda(CONFIG_AGENCIA.valorDominio)})`);
      }

      if (optManutencao.checked) {
        itens.push(`Plano de Manutenção (${formatarMoeda(CONFIG_AGENCIA.valorManutencao)}/mês)`);
        rowMensalEl.style.display = "flex";
        totalMensalEl.textContent = `${formatarMoeda(CONFIG_AGENCIA.valorManutencao)}/mês`;
      } else {
        rowMensalEl.style.display = "none";
      }

      summaryList.innerHTML = itens.map((item) => `<li>${item}</li>`).join("");
      totalUnicoEl.textContent = formatarMoeda(totalProjeto);
      totalEntradaEl.textContent = formatarMoeda(entrada);

      let textoWpp = `Olá! Fiz uma simulação no site da ${nomeCompleto} e gostaria de avançar com este orçamento:\n\n`;
      textoWpp += `• Modelo: *${nomePlano}* (${formatarMoeda(valorBase)})\n`;
      textoWpp += `• Registro + Config. de Domínio: *${optDominio.checked ? `Sim (+ ${formatarMoeda(CONFIG_AGENCIA.valorDominio)})` : "Já tenho domínio"}*\n`;
      textoWpp += `• Total Inicial: *${formatarMoeda(totalProjeto)}* (Entrada de ${formatarMoeda(entrada)})\n`;
      textoWpp += `• Manutenção Mensal: *${optManutencao.checked ? `Sim (${formatarMoeda(CONFIG_AGENCIA.valorManutencao)}/mês)` : "Não"}*\n\n`;
      textoWpp += `Podemos conversar sobre o início do projeto?`;

      btnEnviarSimulacao.href = `https://wa.me/${CONFIG_AGENCIA.whatsappNumero}?text=${encodeURIComponent(textoWpp)}`;
      btnEnviarSimulacao.target = "_blank";
      btnEnviarSimulacao.rel = "noopener noreferrer";
    }

    radiosTipo.forEach((r) => r.addEventListener("change", atualizarCalculadora));
    optManutencao.addEventListener("change", atualizarCalculadora);
    optDominio.addEventListener("change", atualizarCalculadora);
    atualizarCalculadora();
  }

  // =========================================================
  // 4. MENU MOBILE
  // =========================================================
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        navLinks.classList.remove("active");
      });
    });
  }

  // =========================================================
  // 5. ACORDEÃO DE PERGUNTAS FREQUENTES (FAQ)
  // =========================================================
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((el) => el.classList.remove("open"));
      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });

  // =========================================================
  // 6. BARRA DE PROGRESSO E SOMBRA DO HEADER AO ROLAR
  // =========================================================
  const scrollProgress = document.getElementById("scrollProgress");
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${scrollPercent}%`;

    if (header) {
      if (scrollTop > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });

  // =========================================================
  // 7. ANIMAÇÃO DE APARIÇÃO SUAVE (REVEAL)
  // =========================================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});