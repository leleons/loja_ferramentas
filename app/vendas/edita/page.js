import { redirect } from "next/navigation";
import { vendas } from "../../../database/tables"; // Ajuste o caminho se necessário

async function editaVenda(formData) { 
  'use server';
  const id = formData.get('id');
  const total = formData.get('total');
  const data_venda = formData.get('data_venda');

  const venda = await vendas.findByPk(id);
  
  // Atualiza os campos
  venda.total = total;
  venda.data_venda = data_venda;
  
  await venda.save();

  redirect('/vendas');
}

async function TelaEditaVendas({ searchParams }) {
    // Pega o ID que vem na URL (ex: /vendas/editar?id=5)
    const id = searchParams.id;
    const venda = await vendas.findByPk(id);

    // Precisamos converter a data para o formato yyyy-mm-dd para o input funcionar
    const dataFormatada = venda.data_venda 
        ? new Date(venda.data_venda).toISOString().split('T')[0] 
        : '';

    return (
      <>
        <h1>Editando a Venda</h1>
        <form action={editaVenda}>
          <input type="hidden" name="id" defaultValue={venda.id} />
          
          <label htmlFor="total">Total</label><br />
          {/* step="any" aceita valores decimais/moeda */}
          <input type="number" step="any" name="total" defaultValue={venda.total} /><br />

          <label htmlFor="data_venda">Data de Venda</label><br />
          <input type="date" name="data_venda" defaultValue={dataFormatada} /><br />

          <button>Salvar</button>
        </form>
      </>
    );
  }
  
export default TelaEditaVendas;