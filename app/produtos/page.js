import { NEXT_HMR_REFRESH_HASH_COOKIE } from "next/dist/client/components/app-router-headers";
import { clientes, produtos } from "../../database/tables";




async function Produtoss() {

    const pro = await produtos.findAll();

    return (

        <div>

            <h1>Produtos</h1>

           <a href="/produtos/novo">Criar Produto</a>

            <table border="1">



                <thead>

                    <tr >

                        <th>ID</th>

                        <th>nome</th>

                        <th>preco</th>

                        <th>estoque</th>

                    </tr>

                </thead>



                <tbody>

                    {

                        pro.map(function (p) {

                            return (

                                <tr key={p.id}>

                                    <td>{p.id}</td>

                                    <td>{p.nome}</td>

                                    <td>{p.preco}</td>
                                    <td>{p.estoque}</td>

                                </tr>

                            )

                        })

                    }

                </tbody>



            </table>



        </div>

    );

}



export default Produtoss;

