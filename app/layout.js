import "./global.css";
import Menu from "../componentes/menu";



export const metadata = {

  title: 'Filmes',

  description: 'Projeto Node.js com Next.js',

}



export default function RootLayout({ children }) {

  return (

    <html lang="pt-br">

      <body>

        <header>

          <Menu />

        </header>

        <main>

          {children}

        </main>

        <footer>



        </footer>

      </body>

    </html>

  )

}