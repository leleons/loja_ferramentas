import { NEXT_HMR_REFRESH_HASH_COOKIE } from "next/dist/client/components/app-router-headers";
import {  vendas } from "../../database/tables";




async function Vendass() {

    const ven = await vendas.findAll();

    return (

        <div>

            <h1>Vendas</h1>

           <a href="/vendas/novo">Criar Vendas</a>

            <table border="1">



                <thead>

                    <tr >

                        <th>ID</th>

                        <th>data_venda</th>

                        <th>total</th>

                    </tr>

                </thead>



                <tbody>

                    {

                        ven.map(function (v) {

                            return (

                                <tr key={v.id}>

                                    <td>{v.id}</td>

                                    <td>{new Date(v.data_venda).toLocaleDateString("pt-BR")}</td>

                                    <td>{v.total}</td>

                                </tr>

                            )

                        })

                    }

                </tbody>



            </table>



        </div>

    );

}



export default Vendass;

