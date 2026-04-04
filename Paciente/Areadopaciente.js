// ================== APLICAR CONFIG GLOBAL ==================
function aplicarConfiguracoesGlobais() {

  // MODO ESCURO
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  // FONTE GRANDE
  if (localStorage.getItem("fonteGrande") === "true") {
    document.body.classList.add("fonte-grande");
  } else {
    document.body.classList.remove("fonte-grande");
  }
}

// chama ao iniciar
aplicarConfiguracoesGlobais();
// ================== USUÁRIO LOGADO ==================
const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuario) {
  window.location.href = "login.html";
}

// ================== ELEMENTOS ==================
const btnNotifications = document.getElementById('btnNotifications');
const btnSettings = document.getElementById('btnSettings');

const menuItems = document.querySelectorAll('.menu-item');
let pages = document.querySelectorAll('.page');

const tabs = document.querySelectorAll('.tabs button');
const appointmentsContents = document.querySelectorAll('.appointments-content');

const proximasContainer = document.getElementById("proximas");

// ================== DADOS USUÁRIO ==================
document.getElementById("sidebarNome").innerText = usuario.nome || "";
document.getElementById("perfilNome").innerText = usuario.nome || "";
document.getElementById("perfilEmail").innerText = usuario.email || "";
document.getElementById("perfilTelefone").innerText = usuario.telefone || "";
document.getElementById("perfilEndereco").innerText = usuario.endereco || "";
document.getElementById("perfilGenero").innerText = usuario.genero || "";
document.getElementById("perfilIdade").innerText = usuario.idade || "";
document.getElementById("perfilCor").innerText = usuario.cor || "";

// ================== MENU ==================
menuItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const pageToShow = item.getAttribute('data-page');

    trocarPagina(pageToShow);

    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// ================== TABS ==================
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    appointmentsContents.forEach((content, i) => {
      content.classList.toggle('active', i === index);
    });
  });
});

// ================== TROCAR PÁGINA ==================
function trocarPagina(id) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(p => {
    p.classList.remove("active");
  });

  const page = document.getElementById(id);

  if (page) {
    page.classList.add("active");
  } else {
    console.warn("Página não encontrada:", id);
  }
}

// ================== NOTIFICAÇÕES ==================
if (btnNotifications) {
  btnNotifications.addEventListener('click', () => {
    abrirPagina("notificacoes");
  });
}

// ================== CONFIG ==================
if (btnSettings) {
  btnSettings.addEventListener('click', () => {
    abrirPagina("configuracoes");
  });
}

// ================== CRIAR PÁGINAS ==================
function abrirPagina(id) {

  let page = document.getElementById(id);

  if (!page) {
    page = document.createElement("section");
    page.id = id;
    page.classList.add("page");

    if (id === "notificacoes") {
      page.innerHTML = `
        <div class="top-bar">
          <button class="btn-voltar" onclick="voltarConsultas()">⬅</button>
          <h1>Notificações</h1>
        </div>
        <p>Você não possui notificações no momento.</p>
      `;
    }

   if (id === "configuracoes") {
  page.innerHTML = `
    <div class="top-bar">
      <button class="btn-voltar" onclick="voltarConsultas()">⬅</button>
      <h1>Configurações</h1>
    </div>

    <div class="config-list">

      <!-- ACESSIBILIDADE -->
      <div class="config-item">
        <h3>⚙️ Acessibilidade</h3>
        <label>
          <input type="checkbox" id="modoEscuro"> Modo escuro
        </label>
        <label>
          <input type="checkbox" id="fonteGrande"> Fonte maior
        </label>
      </div>

      <!-- IDIOMA -->
      <div class="config-item">
        <h3>🌐 Idioma</h3>
        <select>
          <option>Português</option>
          <option>English</option>
          <option>Español</option>
        </select>
      </div>

      <!-- OUVIDORIA -->
      <div class="config-item">
        <h3>📞 Ouvidoria</h3>

        <textarea id="mensagemOuvidoria" placeholder="Digite sua mensagem..."></textarea>

        <button id="enviarOuvidoria">Enviar Mensagem</button>

        <a href="tel:85999999999" class="btn-ligar">📲 Ligar para recepção</a>
      </div>

    </div>
  `;

  setTimeout(configuracoesFuncional, 100);
}

function configuracoesFuncional() {

  const modoEscuro = document.getElementById("modoEscuro");
  const fonteGrande = document.getElementById("fonteGrande");

  // ================= MODO ESCURO =================
  if (modoEscuro) {
    modoEscuro.checked = localStorage.getItem("darkMode") === "true";

    aplicarModoEscuro();

    modoEscuro.addEventListener("change", () => {
      localStorage.setItem("darkMode", modoEscuro.checked);
      aplicarModoEscuro();
    });
  }

  function aplicarModoEscuro() {
    if (localStorage.getItem("darkMode") === "true") {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }

  // ================= FONTE GRANDE =================
  if (fonteGrande) {
    fonteGrande.checked = localStorage.getItem("fonteGrande") === "true";

    aplicarFonte();

    fonteGrande.addEventListener("change", () => {
      localStorage.setItem("fonteGrande", fonteGrande.checked);
      aplicarFonte();
    });
  }

  function aplicarFonte() {
    if (localStorage.getItem("fonteGrande") === "true") {
      document.body.classList.add("fonte-grande");
    } else {
      document.body.classList.remove("fonte-grande");
    }
  }

  // ================= OUVIDORIA =================
  const btnEnviar = document.getElementById("enviarOuvidoria");
  const mensagem = document.getElementById("mensagemOuvidoria");

  if (btnEnviar) {
    btnEnviar.addEventListener("click", () => {

      if (!mensagem.value.trim()) {
        alert("Digite uma mensagem!");
        return;
      }

      let mensagens = JSON.parse(localStorage.getItem("ouvidoria")) || [];

      mensagens.push({
        texto: mensagem.value,
        data: new Date().toLocaleString()
      });

      localStorage.setItem("ouvidoria", JSON.stringify(mensagens));

      alert("Mensagem enviada com sucesso ✅");
      mensagem.value = "";
    });
  }
}

    document.querySelector(".main-content").appendChild(page);
  }

  trocarPagina(id);
}

// ================== VOLTAR ==================
function voltarConsultas() {
  trocarPagina("consultas");

  menuItems.forEach(i => i.classList.remove("active"));
  document.querySelector('[data-page="consultas"]').classList.add("active");
}

// ================== CONSULTAS ==================
function renderConsultas() {

  let consultas = JSON.parse(localStorage.getItem("consultas_" + usuario.email)) || [];

  proximasContainer.innerHTML = "";

  if (consultas.length === 0) {
    proximasContainer.innerHTML = "<p>Nenhuma consulta encontrada.</p>";
    return;
  }

  consultas.forEach(c => {

    const status = c.tipo === "retorno" ? "retorno" : "confirmado";
    const statusTexto = c.tipo === "retorno" ? "Retorno" : "Confirmado";

    const card = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3>${c.especialidade || "Consulta"}</h3>
            <p>${c.motivo || "Aguardando atendimento"}</p>
          </div>
          <span class="status ${status}">${statusTexto}</span>
        </div>
        <div class="card-body">
          <p>📅 ${formatarData(c.data)}</p>
          <p>📌 Aguardando agendamento</p>
        </div>
      </div>
    `;

    proximasContainer.innerHTML += card;
  });
}

function formatarData(data) {
  return new Date(data).toLocaleDateString('pt-BR');
}

// ================== MODAL ==================
const modal = document.getElementById("modalForm");
const fecharModal = document.getElementById("fecharModal");
const tituloForm = document.getElementById("tituloForm");
const form = document.getElementById("formDinamico");

if (fecharModal) {
  fecharModal.onclick = () => modal.classList.add("hidden");
}

// ================== FORMULÁRIOS ==================
function abrirFormulario(tipo) {

  modal.classList.remove("hidden");
  form.innerHTML = "";

 if (tipo === "primeiraConsulta") {
  tituloForm.innerText = "Solicitar Primeira Consulta";

  form.innerHTML = `
    <input name="nome" type="text" placeholder="Nome completo" required>
    <input name="idade" type="number" placeholder="Idade" required>
    <input name="cpf" type="text" placeholder="CPF" required>
    <input name="telefone" type="text" placeholder="Telefone" required>
    <input name="endereco" type="text" placeholder="Endereço" required>
    <input name="responsavel" type="text" placeholder="Nome da mãe ou pai" required>

    <select name="especialidade" required>
      <option value="">Especialidade</option>
      <option>Clínico Geral</option>
      <option>Cardiologia</option>
      <option>Dermatologia</option>
      <option>Ortopedia</option>
      <option>Pediatria</option>
      <option>Ginecologia</option>
      <option>Neurologia</option>
      <option>Psicologia</option>
    </select>

    <textarea name="motivo" placeholder="Por que você precisa da consulta?" required></textarea>
    <textarea name="sintomas" placeholder="Descreva o que está sentindo"></textarea>
    <textarea name="alergias" placeholder="Possui alguma alergia?"></textarea>

    <button type="submit">Solicitar Consulta</button>
  `;
}

if (tipo === "retorno") {
  tituloForm.innerText = "Solicitar Retorno";

  form.innerHTML = `
    <select name="especialidade" required>
      <option value="">Especialidade</option>
      <option>Clínico Geral</option>
      <option>Cardiologia</option>
      <option>Dermatologia</option>
      <option>Ortopedia</option>
    </select>

    <input name="data" type="date" required>

    <textarea name="motivo" placeholder="Motivo do retorno" required></textarea>

    <button type="submit">Solicitar Retorno</button>
  `;
} 
   setTimeout(() => {
  const inputData = form.querySelector('input[name="data"]');

  if (inputData) {
    const hoje = new Date();
    const limite = new Date();
    limite.setDate(hoje.getDate() + 30);

    inputData.min = hoje.toISOString().split("T")[0];
    inputData.max = limite.toISOString().split("T")[0];
  }
}, 100);

  if (tipo === "documento") {
    tituloForm.innerText = "Solicitar Documento";

    form.innerHTML = `
      <select name="tipoDoc" required>
        <option value="">Tipo de documento</option>
        <option>Atestado</option>
        <option>Laudo</option>
        <option>Receita</option>
      </select>
      <input name="descricao" type="text" placeholder="Descrição" required>
      <button type="submit">Solicitar</button>
    `;
  }

  form.onsubmit = (e) => {
    e.preventDefault();

    const dados = new FormData(form);
    let obj = {};

    dados.forEach((value, key) => {
      obj[key] = value;
    });

    obj.tipo = tipo;

    if (tipo === "primeiraConsulta" || tipo === "retorno") {

      let consultas = JSON.parse(localStorage.getItem("consultas_" + usuario.email)) || [];

      consultas.push(obj);

      localStorage.setItem("consultas_" + usuario.email, JSON.stringify(consultas));

      renderConsultas();
    }

    if (tipo === "documento") {
      let docs = JSON.parse(localStorage.getItem("docs_" + usuario.email)) || [];

      docs.push(obj);

      localStorage.setItem("docs_" + usuario.email, JSON.stringify(docs));
    }

    alert("Salvo com sucesso ✅");
    modal.classList.add("hidden");
  };
}

// ================== INIT ==================
renderConsultas();
// botão sair
const btnSair = document.getElementById("btnSair2");

if (btnSair) {
  btnSair.addEventListener("click", () => {
    localStorage.removeItem("usuarioLogado"); // limpa usuário
    window.location.href = "/index.html"; // volta pra tela inicial
  });
}
// ================== EDITAR PERFIL ==================
const btnEditarPerfil = document.querySelector(".primary-btn");

if (btnEditarPerfil) {
  btnEditarPerfil.addEventListener("click", () => {

    modal.classList.remove("hidden");
    tituloForm.innerText = "Editar Perfil";

    form.innerHTML = `
      <input name="nome" type="text" placeholder="Nome" value="${usuario.nome || ""}" required>
      <input name="telefone" type="text" placeholder="Telefone" value="${usuario.telefone || ""}">
      <input name="endereco" type="text" placeholder="Endereço" value="${usuario.endereco || ""}">
      
      <select name="genero">
        <option value="">Gênero</option>
        <option ${usuario.genero === "Masculino" ? "selected" : ""}>Masculino</option>
        <option ${usuario.genero === "Feminino" ? "selected" : ""}>Feminino</option>
        <option ${usuario.genero === "Outro" ? "selected" : ""}>Outro</option>
      </select>

      <input name="idade" type="number" placeholder="Idade" value="${usuario.idade || ""}">
      <input name="cor" type="text" placeholder="Cor" value="${usuario.cor || ""}">

      <button type="submit">Salvar Alterações</button>
    `;

    form.onsubmit = (e) => {
      e.preventDefault();

      const dados = new FormData(form);

      dados.forEach((value, key) => {
        usuario[key] = value;
      });

      localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

      atualizarPerfilTela();

      alert("Perfil atualizado ✅");
      modal.classList.add("hidden");
    };
  });
}

// ================== ATUALIZAR TELA ==================
function atualizarPerfilTela() {
  document.getElementById("sidebarNome").innerText = usuario.nome || "";
  document.getElementById("perfilNome").innerText = usuario.nome || "";
  document.getElementById("perfilEmail").innerText = usuario.email || "";
  document.getElementById("perfilTelefone").innerText = usuario.telefone || "";
  document.getElementById("perfilEndereco").innerText = usuario.endereco || "";
  document.getElementById("perfilGenero").innerText = usuario.genero || "";
  document.getElementById("perfilIdade").innerText = usuario.idade || "";
  document.getElementById("perfilCor").innerText = usuario.cor || "";
}

// chama ao iniciar
atualizarPerfilTela();


// ================== EDITAR FOTO ==================
const btnEditarFoto = document.querySelector(".edit-photo-btn");
const inputFoto = document.getElementById("inputFoto");
const fotoPerfil = document.querySelector(".profile-photo img");
const fotoSidebar = document.querySelector(".profile img");

if (btnEditarFoto) {
  btnEditarFoto.addEventListener("click", () => {
    inputFoto.click();
  });
}

if (inputFoto) {
  inputFoto.addEventListener("change", () => {

    const file = inputFoto.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
      const imagemBase64 = e.target.result;

      usuario.foto = imagemBase64;

      localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

      atualizarFotoTela();
    };

    reader.readAsDataURL(file);
  });
}

// ================== ATUALIZAR FOTO ==================
function atualizarFotoTela() {
  if (usuario.foto) {
    if (fotoPerfil) fotoPerfil.src = usuario.foto;
    if (fotoSidebar) fotoSidebar.src = usuario.foto;
  }
}

// chama ao iniciar
atualizarFotoTela();