import { redirect } from "next/navigation";
import { vendas } from "../../../database/tables";

 async function inserevendas(formData){
    'use server';
   const dados = {
   total: formData.get('total'),
   data_venda: formData.get('data_venda')
   };
   await vendas.create(dados)
    redirect('/vendas');
 }

function TelaNovaVendas(){
return(
    
   <form action={inserevendas}>
   <label htmlFor="total">Total</label><br/>
   <input type="text" name="total"/> <br/>

   <label htmlFor="data_venda">Data de Venda</label><br/>
   <input type="date" name="data_venda"/> <br/>


 <button>Cadastrar</button>

 </form> 

)
}
export default TelaNovaVendas;