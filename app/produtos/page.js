import { revalidatePath } from "next/cache"; // Importante para atualizar a tela
import Link from "next/link"; // Importante para os botões
import { produtos } from "../../database/tables"; // Caminho do banco para a página de lista

// --- SERVER ACTION: EXCLUIR ---
async function apagarProduto(formData) {
  "use server";
  const id = formData.get("id");

  await produtos.destroy({
    where: { id: id }
  });

  // Apenas atualiza a lista, não precisa redirecionar
  revalidatePath("/produtos");
}

// --- COMPONENTE DE LISTAGEM ---
export default async function ProdutosLista() {
  const listaProdutos = await produtos.findAll();

  return (
    <div>
      <h1>Lista de Produtos</h1>
      <Link href="/produtos/novo">➕ Novo Produto</Link>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {listaProdutos.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.nome}</td>
              <td>{prod.preco}</td>
              <td>{prod.estoque}</td>
              
              <td>
                <div style={{ display: "flex", gap: "10px" }}>
                  {/* Botão Editar */}
                  <Link href={`/produtos/edita?id=${prod.id}`}>
                    <button>Editar</button>
                  </Link>

                  {/* Botão Excluir */}
                  <form action={apagarProduto}>
                    <input type="hidden" name="id" value={prod.id} />
                    <button type="submit">Excluir</button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}