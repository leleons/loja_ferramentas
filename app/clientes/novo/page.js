import { redirect } from "next/navigation";
import { clientes } from "../../../database/tables";

 async function insereclientes(formData){
    'use server';
   const dados = {
   nome: formData.get('nome'),
   telefone: formData.get('telefone'),
   email: formData.get('email'),
   endereco: formData.get('endereco')
   };
   await clientes.create(dados);
    redirect('/clientes');
 }

function TelaNovaClientes(){
return(
    
   <form action={insereclientes}>
   <label htmlFor="nome">Nome</label><br/>
   <input type="text" name="nome"/> <br/>

   <label htmlFor="telefone">Telefone</label><br/>
   <input type="text" name="telefone"/> <br/>

   <label htmlFor="email">Email</label><br/>
   <input type="email" name="email"/> <br/>

   <label htmlFor="endereco">Endereco</label><br/>
   <input type="text" name="endereco"/> <br/>
  
 
 <button>Cadastrar</button>

 </form> 

)

}

export default TelaNovaClientes;