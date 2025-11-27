import { categorias } from "../../database/tables";
import { redirect } from "next/navigation";

async function deletaCategoria(formData) {
  'use server';
  const id = formData.get('id');
  const categoria = await categorias.findByPk(id);
  await categoria.destroy();
  redirect('/categorias');
}

export default async function CategoriasPage() {
  const lista = await categorias.findAll();

  return (
    <div>
      <h1>Categorias</h1>
      <a href="/categorias/novo">➕ Nova Categoria</a>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
          </tr>
        </thead>
        <tbody>
          {lista.map(cat => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.nome}</td>
              <td><form action={'categorias/edita'}>
                <input type="hidden" name="id" defaultValue={cat.id}/>
                <button>Editar</button>

              </form>
              </td>
              <td>
                <form action={deletaCategoria}>
                  <input type="hidden" name="id" defaultValue={cat.id} />
                  <button>Excluir</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}