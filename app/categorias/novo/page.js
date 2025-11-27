import { categorias } from "../../../database/tables";
import { redirect } from "next/navigation";

async function insereCategoria(formData) {
  "use server";
  const dados = {
    nome: formData.get("nome"),
    
  };
  await categorias.create(dados);
  redirect("/categorias");
}

export default function NovaCategoria() {
  return (
    <form action={insereCategoria}>
      <label htmlFor="nome">Nome da Categoria</label><br />
      <input type="text" name="nome" required /><br />
      <button>Cadastrar</button>
    </form>
  );
}