let carrinho = [];
function addcarrinho ( nome, preco) {
    carrinho.push({ nome, preco});
    alert(nome + " adicionado ao carrinho!");
}
function enviarwhats () {
    if (carrinho.length ===0) {
        alert("Seu carrinho está vazio!" );
        return;
    }
    let mensagem = "Olá, quero pedir:%0A";
    let total = 0;
    carrinho.forEach(item => {
        mensagem += `- ${item.nome} (R$${item.preco})%0A`;
        total += item.preco;
    });
    mensagem += `%0ATotal: R$${total}`;
    let numero = "5584921443589";
    let url = `https:/wa.me/5584921443589?text=Olá, Tudo Bem? Quero fazer meu pedido!`;
    window.open(url, "_blank");
}
const btnwhatsapp = document.getElementById("btnwhatsapp");
const btnpecaagora = document.getElementById("btnpecaagora");

function abrirWhatsApp() {
    const numero = "5584921443589";
    const mensagem = encodeURIComponent("Olá, Tudo Bem? Quero fazer meu pedido!");
    const url = `https://wa.me/5584921443589?text=${mensagem}`;
    window.open(url, "_blank");
}
btnwhatsapp.addEventListener("click", abrirWhatsApp);
btnpecaagora.addEventListener("click", abrirWhatsApp);