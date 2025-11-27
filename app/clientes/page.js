import { NEXT_HMR_REFRESH_HASH_COOKIE } from "next/dist/client/components/app-router-headers";
import { clientes } from "../../database/tables";




async function Clientess() {

    const cli = await clientes.findAll();

    return (

        <div>

            <h1>Clientes</h1>

           <a href="/clientes/novo">Criar Cliente</a>

            <table border="1">



                <thead>

                    <tr >

                        <th>ID</th>

                        <th>nome</th>

                        <th>email</th>

                        <th>telefone</th>

                        <th>endereco</th>

                    </tr>

                </thead>



                <tbody>

                    {

                        cli.map(function (c) {

                            return (

                                <tr key={c.id}>

                                    <td>{c.id}</td>

                                    <td>{c.nome}</td>

                                    <td>{c.email}</td>

                                    <td>{c.telefone}</td>

                                    <td>{c.endereco}</td>

                                </tr>

                            )

                        })

                    }

                </tbody>



            </table>



        </div>

    );

}



export default Clientess;

