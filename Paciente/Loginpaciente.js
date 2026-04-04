// ----------------- TROCAR TELAS -----------------
function mostrarCadastro() {
    esconderTodos();
    document.getElementById("cadastro-container").style.display = "block";
}

function mostrarRecuperar() {
    esconderTodos();
    document.getElementById("recuperar-box").style.display = "block";
}

function voltarLogin() {
    esconderTodos();
    document.getElementById("login-box").style.display = "block";
}

function esconderTodos() {
    document.getElementById("login-box").style.display = "none";
    document.getElementById("cadastro-container").style.display = "none";
    document.getElementById("recuperar-box").style.display = "none";
}

// ----------------- CADASTRAR -----------------
function cadastrar() {

    const nome = document.getElementById("cadNome").value.trim();
    const cpf = document.getElementById("cadCPF").value.trim();
    const idade = document.getElementById("cadIdade").value.trim();
    const genero = document.getElementById("cadGenero").value;
    const cor = document.getElementById("cadCor").value.trim();
    const email = document.getElementById("cadEmail").value.trim();
    const telefone = document.getElementById("cadTelefone").value.trim();
    const endereco = document.getElementById("cadEndereco").value.trim();
    const senha = document.getElementById("cadSenha").value;
    const senhaConfirm = document.getElementById("cadRepetirSenha").value;

    // VALIDAÇÃO
    if(!nome || !cpf || !idade || !genero || !cor || !email || !telefone || !endereco || !senha || !senhaConfirm) {
        mostrarMsg("cadMsg", "Preencha todos os campos!", "red");
        return;
    }

    if(senha !== senhaConfirm) {
        mostrarMsg("cadMsg", "As senhas não coincidem!", "red");
        return;
    }

    if(cpf.length < 11) {
        mostrarMsg("cadMsg", "CPF inválido!", "red");
        return;
    }

    if(!email.includes("@")) {
        mostrarMsg("cadMsg", "Email inválido!", "red");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // VERIFICA EMAIL OU CPF DUPLICADO
    const existe = usuarios.find(u => u.email === email || u.cpf === cpf);
    if(existe) {
        mostrarMsg("cadMsg", "Email ou CPF já cadastrado!", "red");
        return;
    }

    // 🔒 "CRIPTOGRAFIA" SIMPLES
    const senhaHash = btoa(senha);

    // SALVA TODOS OS DADOS
    const novoUsuario = {
        nome,
        cpf,
        idade,
        genero,
        cor,
        email,
        telefone,
        endereco,
        senha: senhaHash
    };

    usuarios.push(novoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mostrarMsg("cadMsg", "Conta criada com sucesso!", "green");

    limparCadastro();
    setTimeout(voltarLogin, 1500);
}

// ----------------- LOGIN -----------------
function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const senhaHash = btoa(senha);

    const usuario = usuarios.find(u => u.email === email && u.senha === senhaHash);

    if(usuario) {
        localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
        window.location.href = "areadopaciente.html";
    } else {
        mostrarMsg("loginErro", "Email ou senha inválidos!", "red");
    }
}

// ----------------- RECUPERAR -----------------
function recuperar() {
    const email = document.getElementById("recEmail").value.trim();

    if(!email) {
        mostrarMsg("recMsg", "Digite um email!", "red");
        return;
    }

    mostrarMsg("recMsg", "Se existir, enviaremos instruções.", "green");
}

// ----------------- FUNÇÕES AUXILIARES -----------------
function mostrarMsg(id, texto, cor) {
    const el = document.getElementById(id);
    el.style.color = cor;
    el.innerText = texto;
}

function limparCadastro() {
    document.getElementById("cadNome").value = "";
    document.getElementById("cadCPF").value = "";
    document.getElementById("cadIdade").value = "";
    document.getElementById("cadGenero").value = "";
    document.getElementById("cadCor").value = "";
    document.getElementById("cadEmail").value = "";
    document.getElementById("cadTelefone").value = "";
    document.getElementById("cadEndereco").value = "";
    document.getElementById("cadSenha").value = "";
    document.getElementById("cadRepetirSenha").value = "";
}