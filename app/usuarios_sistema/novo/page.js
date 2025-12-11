import { redirect } from "next/navigation";
import { usuarios_sistema } from "../../../database/tables";

async function insereusuario(formData){
  'use server';
  const dados = {
    login: formData.get('login'),
    senha: formData.get('senha'),
    funcionario_id: formData.get('funcionario_id')
  };
  
  await usuarios_sistema.create(dados);
  redirect('/usuarios_sistema');
}

function TelaNovaUsuarios(){
  return(
    
    <form action={insereusuario}>
      <label htmlFor="login">Login</label><br/>
      <input type="text" name="login"/> <br/>

      <label htmlFor="senha">Senha</label><br/>
      <input type="password" name="senha"/> <br/>

      <label htmlFor="funcionario_id">ID do Funcionário</label><br/>
      <input type="number" name="funcionario_id"/> <br/>
    
      <button>Cadastrar</button>

    </form> 
  )
}

export default TelaNovaUsuarios;