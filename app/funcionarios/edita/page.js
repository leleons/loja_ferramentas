import { redirect } from "next/navigation";
import { funcionarios } from "../../../database/tables";

async function editaFuncionario(formData) { 
  'use server';
  const id = formData.get('id');
  const nome = formData.get('nome');
  const email = formData.get('email');
  const cargo = formData.get('cargo');
  const telefone = formData.get('telefone');

  const funcionario = await funcionarios.findByPk(id);
  funcionario.nome = nome;
  funcionario.email = email;
  funcionario.cargo = cargo;
  funcionario.telefone = telefone;

  await funcionario.save();
  redirect('/funcionarios');
}

async function TelaEditaFuncionario({ searchParams }) {
  const id = searchParams.id;
  const funcionario = await funcionarios.findByPk(id);

  return (
    <>
      <h1>Editando o Funcionário</h1>
      <form action={editaFuncionario}>
        <input type="hidden" name="id" defaultValue={funcionario.id} />

        <label htmlFor="nome">Nome</label><br />
        <input type="text" name="nome" defaultValue={funcionario.nome} /><br />

        <label htmlFor="email">Email</label><br />
        <input type="email" name="email" defaultValue={funcionario.email} /><br />

        <label htmlFor="cargo">Cargo</label><br />
        <input type="text" name="cargo" defaultValue={funcionario.cargo} /><br />

        <label htmlFor="telefone">Telefone</label><br />
        <input type="text" name="telefone" defaultValue={funcionario.telefone} /><br />

        <button>Salvar</button>
      </form>
    </>
  );
}

export default TelaEditaFuncionario;
