import { revalidatePath } from "next/cache"; // Importante para atualizar a lista após excluir
import Link from "next/link"; // Importante para os links de navegação
import { usuarios_sistema } from "../../database/tables";

// --- SERVER ACTION PARA EXCLUIR ---
async function apagarUsuario(formData) {
  "use server";
  const id = formData.get("id");

  // Deleta do banco de dados
  await usuarios_sistema.destroy({
    where: { id: id }
  });

  // Atualiza a tela de listagem
  revalidatePath("/usuarios_sistema");
}

// --- COMPONENTE PRINCIPAL ---
async function UsuariosLista() {
  const listaUsuarios = await usuarios_sistema.findAll();

  return (
    <div>
      <h1>Usuários do Sistema</h1>
      
      {/* Botão para criar novo */}
      <Link href="/usuarios_sistema/novo">➕ Novo Usuário</Link>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Login</th>
            <th>Senha</th>
            <th>ID Funcionário</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {listaUsuarios.map(function (user) {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.login}</td>
                <td>{user.senha}</td>
                <td>{user.funcionario_id}</td>
                
                {/* Célula com os botões */}
                <td>
                  <div style={{ display: "flex", gap: "10px" }}>
                    
                    {/* BOTÃO EDITAR */}
                    {/* Aponta para a pasta 'edita' passando o ID na URL */}
                    <Link href={`/usuarios_sistema/edita?id=${user.id}`}>
                      <button type="button">Editar</button>
                    </Link>

                    {/* BOTÃO EXCLUIR */}
                    <form action={apagarUsuario}>
                      <input type="hidden" name="id" value={user.id} />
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

export default UsuariosLista;