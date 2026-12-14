// Modo claro/escuro. Abre no escuro e lembra a escolha da pessoa entre as páginas.
// Fica no <head>, sem defer, para aplicar o tema antes de a página aparecer (sem piscar).
(function () {
  const raiz = document.documentElement;
  const cores = { dark: "#1d3524", light: "#d5efca" };

  function aplicar(tema) {
    raiz.dataset.theme = tema;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = cores[tema];

    const proximo = tema === "dark" ? "Ativar modo claro" : "Ativar modo escuro";
    document.querySelectorAll(".tema-botao").forEach((botao) => {
      botao.setAttribute("aria-label", proximo);
      botao.title = proximo;
    });
  }

  let tema = "dark";
  try {
    const salvo = localStorage.getItem("tema");
    if (salvo === "light" || salvo === "dark") tema = salvo;
  } catch (erro) { /* navegador sem localStorage: fica no padrão */ }
  aplicar(tema);

  document.addEventListener("DOMContentLoaded", () => {
    aplicar(raiz.dataset.theme);
    document.querySelectorAll(".tema-botao").forEach((botao) => {
      botao.addEventListener("click", () => {
        const novo = raiz.dataset.theme === "dark" ? "light" : "dark";
        aplicar(novo);
        try { localStorage.setItem("tema", novo); } catch (erro) { /* ignora */ }
      });
    });
  });
})();
