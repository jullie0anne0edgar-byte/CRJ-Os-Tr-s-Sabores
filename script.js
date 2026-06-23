let pedidos = [];
let total = 0;

function adicionarPedido(nome, preco){

  pedidos.push({
    nome,
    preco
  });

  total += preco;

  atualizarCarrinho();
}

function atualizarCarrinho(){

  const lista = document.getElementById("listaPedidos");

  lista.innerHTML = "";

  pedidos.forEach(item => {

    let li = document.createElement("li");

    li.innerHTML = `
      ${item.nome} - R$ ${item.preco.toFixed(2)}
    `;

    lista.appendChild(li);

  });

  document.getElementById("total").innerHTML =
    `Total: R$ ${total.toFixed(2)}`;
}

function enviarWhatsApp(){

  if(pedidos.length === 0){
    alert("Adicione algum item!");
    return;
  }

  let mensagem = "🍰 *NOVO PEDIDO* %0A%0A";

  pedidos.forEach(item => {

    mensagem += `• ${item.nome} - R$ ${item.preco.toFixed(2)} %0A`;

  });

  mensagem += `%0A💰 *Total:* R$ ${total.toFixed(2)}`;

  const numero = "5589981102659";

  const url =
    `https://wa.me/${numero}?text=${mensagem}`;

  window.open(url, "_blank");
}