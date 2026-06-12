function enviarDadosForm(event) {
    event.preventDefault();

    // Capturando os elementos obrigatórios e novos do formulário
    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("ipEmail").value;
    let telefone = document.getElementById("ipTelefone").value;
    let endereco = document.getElementById("ipEndereco").value;
    let dtNascimento = document.getElementById("ipDtNascimento").value;
    let textoMensagem = document.getElementById("taMensagem").value;
    
    // Captura o Select de onde conheceu
    let conheceuSelect = document.getElementById("slConheceu");
    let conheceuSelecionado = conheceuSelect.options[conheceuSelect.selectedIndex].text;
    
    // Captura se o checkbox está marcado
    let recebeNovidades = document.getElementById("ckNovidades").checked ? "Sim" : "Não";

    // Validação básica manual para travar o envio se faltar os obrigatórios com asterisco (*)
    if (!nome || !email) {
        alert("Por favor, preencha os campos obrigatórios (Nome e Email).");
        return;
    }

    // Tratamento e formatação da data se estiver preenchida
    let dataFormatada = "";
    if (dtNascimento) {
        let partes = dtNascimento.split("-");
        let data = new Date(partes[0], partes[1] - 1, partes[2]);
        dataFormatada = data.toLocaleDateString("pt-BR");
    }

    // injetando os textos nos parágrafos da seção de confirmação
    document.getElementById("pNome").innerText = "Nome: " + nome;
    document.getElementById("pEmail").innerText = "Email: " + email;
    document.getElementById("pTelefone").innerText = "Telefone: " + telefone;
    document.getElementById("pEndereco").innerText = "Endereço: " + endereco;
    document.getElementById("pData").innerText = "Data de Nascimento: " + dataFormatada;
    document.getElementById("pConheceu").innerText = "Onde nos conheceu: " + conheceuSelecionado;
    document.getElementById("pMensagem").innerText = "Mensagem: " + textoMensagem;
    document.getElementById("pNovidades").innerText = "Deseja receber novidades? " + recebeNovidades;

    // Torna visível a seção "CONFIRMAÇÃO DOS DADOS" exigida na página 3
    document.getElementById("secaoConfirmacao").style.display = "block";
}

// Função do segundo botão da folha 3
function concluirEnvio() {
    alert("Formulário enviado com sucesso e concluído!");
}