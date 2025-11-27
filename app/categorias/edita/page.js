import { redirect } from "next/navigation";
import { categorias } from "../../../database/tables";



async function editaCategoria(formData) { 
  'use server';
  const id = formData.get('id');
  const nome = formData.get('nome');

  const categoria = await categorias.findByPk(id);
  categoria.nome = nome;
  await categoria.save();

  redirect('/categorias');
}

async function TelaEditaCategorias({ searchParams }) {
    const id = searchParams.id;
    const categoria = await categorias.findByPk(id);
    return (
      <>
        <h1>Editando a Categoria</h1>
        <form action={editaCategoria}>
          <input type="hidden" name="id" defaultValue={categoria.id} />
          <label htmlFor="nome">Nome da Categoria</label><br />
          <input type="text" name="nome" defaultValue={categoria.nome} /><br />
          <button>Salvar</button>
        </form>
      </>
    );
  }
  
export default TelaEditaCategorias;