import { revalidatePath } from "next/cache"; // Importante para atualizar a lista
import Link from "next/link"; // Importante para os links
import { clientes } from "../../database/tables";

// --- SERVER ACTION PARA EXCLUIR ---
async function apagarCliente(formData) {
  "use server";
  const id = formData.get("id");

  // Deleta do banco de dados
  await clientes.destroy({
    where: { id: id }
  });

  // Atualiza a tela de listagem
  revalidatePath("/clientes");
}

// --- COMPONENTE PRINCIPAL ---
async function Clientess() {
  const cli = await clientes.findAll();

  return (
    <div>
      <h1>Clientes</h1>
      
      {/* Link para criar novo (Melhor que usar <a>) */}
      <Link href="/clientes/novo">Criar Cliente</Link>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Endereço</th>
            <th>Ações</th> {/* Nova coluna */}
          </tr>
        </thead>

        <tbody>
          {cli.map(function (c) {
            return (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.nome}</td>
                <td>{c.email}</td>
                <td>{c.telefone}</td>
                <td>{c.endereco}</td>
                
                {/* Célula com os botões */}
                <td>
                  <div style={{ display: "flex", gap: "10px" }}>
                    
                    {/* BOTÃO EDITAR */}
                    <Link href={`/clientes/edita?id=${c.id}`}>
                      <button type="button">Editar</button>
                    </Link>

                    {/* BOTÃO EXCLUIR */}
                    <form action={apagarCliente}>
                      <input type="hidden" name="id" value={c.id} />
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

export default Clientess;