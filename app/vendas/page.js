
import { revalidatePath } from "next/cache"; // Faltava importar isso
import Link from "next/link"; // Faltava importar isso
import { vendas } from "../../database/tables";

// --- SERVER ACTION PARA EXCLUIR ---
async function apagarVenda(formData) {
  "use server";
  const id = formData.get("id");

  // Deleta do banco de dados
  await vendas.destroy({
    where: { id: id }
  });

  // Atualiza a tela de listagem
  revalidatePath("/vendas");
}

// --- COMPONENTE PRINCIPAL ---
async function Vendass() {
  const ven = await vendas.findAll();

  return (
    <div>
      <h1>Vendas</h1>
      {/* Melhor usar Link aqui também ao invés de <a> */}
      <Link href="/vendas/novo">➕ Nova Venda</Link>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Data de Venda</th>
            <th>Total</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {ven.map(function (v) {
            return (
              <tr key={v.id}>
                <td>{v.id}</td>
                {/* Formata a data bonitinha */}
                <td>{new Date(v.data_venda).toLocaleDateString("pt-BR", {timeZone: 'UTC'})}</td>
                <td>{v.total}</td>
                
                {/* Célula com os botões */}
                <td>
                  <div style={{ display: "flex", gap: "10px" }}>
                    
                    {/* BOTÃO EDITAR CORRIGIDO */}
                    {/* Aponta para a pasta 'edita' passando o ID na URL */}
                    <Link href={`/vendas/edita?id=${v.id}`}>
                      <button type="button">Editar</button>
                    </Link>

                    {/* BOTÃO EXCLUIR */}
                    <form action={apagarVenda}>
                      <input type="hidden" name="id" value={v.id} />
                      <button type="submit">Excluir</button>
                    </form>

                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export default Vendass;