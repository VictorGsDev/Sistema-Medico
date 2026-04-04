// ----------------- TROCAR TELAS -----------------
function mostrarCadastro() {
    esconderTodos();
    document.getElementById("cadastro-box").style.display = "block";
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
    document.getElementById("cadastro-box").style.display = "none";
    document.getElementById("recuperar-box").style.display = "none";
}

// ----------------- CADASTRAR -----------------
function cadastrar() {
    const crm = document.getElementById("cadCRM").value;
    const senha = document.getElementById("cadSenha").value;
    const senhaConfirm = document.getElementById("cadRepetirSenha").value;

    // Validação de campos
    if(crm === "" || senha === "" || senhaConfirm === "") {
        document.getElementById("cadMsg").style.color = "red";
        document.getElementById("cadMsg").innerText = "Preencha todos os campos!";
        return;
    }

    if(senha !== senhaConfirm) {
        document.getElementById("cadMsg").style.color = "red";
        document.getElementById("cadMsg").innerText = "As senhas não coincidem!";
        return;
    }

    // Recupera lista de médicos do localStorage
    let medicos = JSON.parse(localStorage.getItem("medicos")) || [];

    // Verifica se o CRM já está cadastrado
    const existe = medicos.find(m => m.crm === crm);
    if(existe) {
        document.getElementById("cadMsg").style.color = "red";
        document.getElementById("cadMsg").innerText = "CRM já cadastrado!";
        return;
    }

    // Adiciona novo médico
    medicos.push({ crm, senha });
    localStorage.setItem("medicos", JSON.stringify(medicos));

    document.getElementById("cadMsg").style.color = "green";
    document.getElementById("cadMsg").innerText = "Conta criada com sucesso!";

    // Volta para login após 1,5 segundos
    setTimeout(voltarLogin, 1500);
}

// ----------------- LOGIN -----------------
function login() {
    const crm = document.getElementById("loginCRM").value;
    const senha = document.getElementById("loginSenha").value;

    const medicos = JSON.parse(localStorage.getItem("medicos")) || [];

    const medico = medicos.find(m => m.crm === crm && m.senha === senha);

    if(medico) {
        // Salva médico logado
        localStorage.setItem("medicoLogado", crm);

        // Redireciona para área do médico
        window.location.href = "Areadomedico.html";
    } else {
        document.getElementById("loginErro").style.color = "red";
        document.getElementById("loginErro").innerText = "CRM ou senha inválidos!";
    }
}

// ----------------- RECUPERAR SENHA -----------------
function recuperar() {
    const crm = document.getElementById("recCRM").value;

    if(crm === "") {
        document.getElementById("recMsg").style.color = "red";
        document.getElementById("recMsg").innerText = "Digite o CRM!";
        return;
    }

    document.getElementById("recMsg").style.color = "green";
    document.getElementById("recMsg").innerText = "Se existir, enviaremos instruções por email.";
}