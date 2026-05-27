// Pegamos o formulário para escutar o evento de envio
const form = document.getElementById("form-produto");

// Essa função busca todos os produtos no backend e monta a tabela na tela
async function listarProdutos() {
  const response = await fetch("http://localhost:3000/produtos");
  const produtos = await response.json();

  const tbody = document.getElementById("lista-produtos");

  // Limpamos a tabela antes de renderizar para não duplicar os itens
  tbody.innerHTML = "";

  // Para cada produto que veio do backend, criamos uma linha na tabela
  produtos.forEach((produto) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${produto.id}</td>
      <td>${produto.nome}</td>
      <td>R$ ${parseFloat(produto.preco).toFixed(2)}</td>
      <td>${produto.categoria}</td>
    `;

    tbody.appendChild(tr);
  });
}

// Quando o formulário é enviado, capturamos os dados e mandamos para o backend
form.addEventListener("submit", async (event) => {
  // Evita que a página recarregue ao clicar no botão
  event.preventDefault();

  // Lemos o valor de cada campo do formulário
  const nome = document.getElementById("nome").value;
  const preco = document.getElementById("preco").value;
  const categoria = document.getElementById("categoria").value;
  

  // Montamos o objeto que será enviado como JSON para o backend
  const produto = { nome, preco, categoria };

  // Fazemos o POST — enviamos o produto para ser salvo no servidor
  await fetch("http://localhost:3000/produtos", {
    method: "POST",
    headers: {
      // Avisamos o backend que estamos enviando JSON
      "Content-Type": "application/json",
    },
    body: JSON.stringify(produto),
  });

  // Limpamos o formulário após o envio
  form.reset();

  // Atualizamos a tabela imediatamente para mostrar o novo produto
  listarProdutos();
});

// Quando a página abre, já carregamos os produtos existentes
listarProdutos();