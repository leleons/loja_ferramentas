import { redirect } from "next/navigation";
import { produtos } from "../../../database/tables";

 async function insereprodutos(formData){
    'use server';
   const dados = {
   nome: formData.get('nome'),
   preco: formData.get('preco'),
   estoque: formData.get('estoque'),
   };
   await produtos.create(dados);
    redirect('/produtos');
 }

function TelaNovaProdutos(){
return(
    
   <form action={insereprodutos}>
   <label htmlFor="nome">Nome</label><br/>
   <input type="text" name="nome"/> <br/>

   <label htmlFor="preco">Preco</label><br/>
   <input type="text" name="preco"/> <br/>

   <label htmlFor="estoque">Estoque</label><br/>
   <input type="text" name="estoque"/> <br/>
  
 
 <button>Cadastrar</button>

 </form> 

)

}

export default TelaNovaProdutos;