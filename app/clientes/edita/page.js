import { redirect } from "next/navigation";
import { clientes } from "../../../database/tables"; // Atenção aos 3 '../'

async function salvaEdicaoCliente(formData) {
  'use server';
  const id = formData.get('id');
  
  // Busca o cliente original
  const cliente = await clientes.findByPk(id);

  // Atualiza os dados
  cliente.nome = formData.get('nome');
  cliente.email = formData.get('email');
  cliente.telefone = formData.get('telefone');
  cliente.endereco = formData.get('endereco');

  await cliente.save();
  redirect('/clientes');
}

export default async function TelaEditaCliente({ searchParams }) {
  const id = searchParams.id;
  const cliente = await clientes.findByPk(id);

  return (
    <div>
      <h1>Editar Cliente</h1>
      <form action={salvaEdicaoCliente}>
        <input type="hidden" name="id" defaultValue={cliente.id} />

        <label>Nome:</label><br/>
        <input type="text" name="nome" defaultValue={cliente.nome} /><br/>

        <label>Email:</label><br/>
        <input type="email" name="email" defaultValue={cliente.email} /><br/>

        <label>Telefone:</label><br/>
        <input type="text" name="telefone" defaultValue={cliente.telefone} /><br/>

        <label>Endereço:</label><br/>
        <input type="text" name="endereco" defaultValue={cliente.endereco} /><br/>

        <button>Salvar Alterações</button>
      </form>
    </div>
  );
}