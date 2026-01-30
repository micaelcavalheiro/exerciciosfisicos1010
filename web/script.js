function irPara(paginaId) {
  document.querySelectorAll(".pagina").forEach(p => {
    p.classList.remove("ativa");
  });

  document.getElementById(paginaId).classList.add("ativa");
}

irPara("inicio");

