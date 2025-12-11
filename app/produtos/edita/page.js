import { redirect } from "next/navigation";
import { produtos } from "../../../database/tables"; // Ajuste o caminho se necessário

async function editaProduto(formData) { 
  'use server';
  const id = formData.get('id');
  const nome = formData.get('nome');
  const preco = formData.get('preco');
  const estoque = formData.get('estoque');

  const produto = await produtos.findByPk(id);
  
  // Atualiza os campos
  produto.nome = nome;
  produto.preco = preco;
  produto.estoque = estoque;
  
  await produto.save();

  redirect('/produtos');
}

async function TelaEditaProdutos({ searchParams }) {
    const id = searchParams.id;
    const produto = await produtos.findByPk(id);

    return (
      <>
        <h1>Editando o Produto</h1>
        <form action={editaProduto}>
          <input type="hidden" name="id" defaultValue={produto.id} />
          
          <label htmlFor="nome">Nome do Produto</label><br />
          <input type="text" name="nome" defaultValue={produto.nome} /><br />

          <label htmlFor="preco">Preço</label><br />
          {/* step="any" permite decimais no preço */}
          <input type="number" step="any" name="preco" defaultValue={produto.preco} /><br />

          <label htmlFor="estoque">Estoque</label><br />
          <input type="number" name="estoque" defaultValue={produto.estoque} /><br />

          <button>Salvar</button>
        </form>
      </>
    );
  }
  
export default TelaEditaProdutos;