 import { redirect } from "next/navigation";
import { funcionarios } from "../../../database/tables";

 async function inserefuncionarios(formData){
    'use server';
   const dados = {
   nome: formData.get('nome'),
   cargo: formData.get('cargo'),
   email: formData.get('email'),
   telefone: formData.get('telefone')
   };
   await funcionarios.create(dados);
    redirect('/funcionarios');
 }

function TelaNovafuncionarios(){
return(
    
   <form action={inserefuncionarios}>
   <label htmlFor="nome">Nome</label><br/>
   <input type="text" name="nome"/> <br/>

   <label htmlFor="cargo">Cargo</label><br/>
   <input type="text" name="cargo"/> <br/>

   <label htmlFor="email">Email</label><br/>
   <input type="email" name="email"/> <br/>

   <label htmlFor="telefone">Telefone</label><br/>
   <input type="text" name="telefone"/> <br/>

 
 <button>Cadastrar</button>

 </form> 

)

}

export default TelaNovafuncionarios;