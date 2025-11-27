import { NEXT_HMR_REFRESH_HASH_COOKIE } from "next/dist/client/components/app-router-headers";
import { funcionarios } from "../../database/tables";
import { redirect } from "next/navigation";

async function deletaFuncionario(formData){
    'use server';
    const id = formData.get('id');
    const funcionario = await funcionarios.findByPk(id);
    await funcionario.destroy();
    redirect('/funcionarios');
    }
    

async function Funcionarioss() {

    const funcs = await funcionarios.findAll();

    return (

        <div>

            <h1>Funcionarios</h1>

           <a href="/funcionarios/novo">Criar Funcionario</a>

            <table border="1">



                <thead>

                    <tr >

                        <th>ID</th>

                        <th>nome</th>

                        <th>email</th>

                        <th>cargo</th>

                        <th>telefone</th>

                    </tr>

                </thead>



                <tbody>

                    {

                        funcs.map(function (f) {

                            return (

                                <tr key={f.id}>

                                    <td>{f.id}</td>

                                    <td>{f.nome}</td>

                                    <td>{f.email}</td>

                                    <td>{f.cargo}</td>

                                    <td>{f.telefone}</td>
                                    <td><form action={'funcionarios/edita'}>
                <input type="hidden" name="id" defaultValue={f.id}/>
                <button>Editar</button>

              </form>
              </td>

                                    <td>
                <form action={deletaFuncionario}>
                  <input type="hidden" name="id"defaultValue={f.id} />
                  <button>Excluir</button>
                </form>
              </td>   
                                </tr>

                            )

                        })

                    }

                </tbody>



            </table>



        </div>

    );

}



export default Funcionarioss;

