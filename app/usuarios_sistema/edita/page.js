import { redirect } from "next/navigation";
import { usuarios_sistema } from "../../../database/tables"; // 3 níveis para voltar à raiz

async function editaUsuario(formData) { 
  'use server';
  const id = formData.get('id');
  
  // Pegando os dados do formulário
  const login = formData.get('login');
  const senha = formData.get('senha');
  const funcionario_id = formData.get('funcionario_id');

  const usuario = await usuarios_sistema.findByPk(id);
  
  // Atualiza os campos
  usuario.login = login;
  usuario.senha = senha;
  usuario.funcionario_id = funcionario_id;
  
  await usuario.save();

  redirect('/usuarios');
}

async function TelaEditaUsuarios({ searchParams }) {
    // Pega o ID que vem na URL (ex: /usuarios/edita?id=2)
    const id = searchParams.id;
    const usuario = await usuarios_sistema.findByPk(id);

    // Verificação de segurança caso o ID não exista
    if (!usuario) return <h1>Usuário não encontrado</h1>;

    return (
      <>
        <h1>Editando Usuário</h1>
        <form action={editaUsuario}>
          <input type="hidden" name="id" defaultValue={usuario.id} />
          
          <label htmlFor="login">Login</label><br />
          <input type="text" name="login" defaultValue={usuario.login} /><br />

          <label htmlFor="senha">Senha</label><br />
          <input type="text" name="senha" defaultValue={usuario.senha} /><br />

          <label htmlFor="funcionario_id">ID do Funcionário</label><br />
          <input type="number" name="funcionario_id" defaultValue={usuario.funcionario_id} /><br />

          <button>Salvar</button>
        </form>
      </>
    );
  }
  
export default TelaEditaUsuarios;