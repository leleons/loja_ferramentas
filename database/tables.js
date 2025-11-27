import { DataTypes } from "sequelize";
import mysql from "./mysql.js";
const categorias = mysql.define('Categorias',{
    nome: DataTypes.STRING
});

const tipos_ferramentas= mysql.define('Tipos_ferramentas',{
   descricao: DataTypes.STRING
});

const formas_pagamento = mysql.define('Formas_pagamento',{
    descricao: DataTypes.STRING
});

const departamentos = mysql.define('Departamentos',{
    nome: DataTypes.STRING
});

const  fornecedores  = mysql.define('Fornecedores',{
    nome: DataTypes.STRING,
    telefone: DataTypes.STRING,
    email: DataTypes.STRING
});

const  funcionarios  = mysql.define('Funcionarios',{
    nome: DataTypes.STRING,
    telefone: DataTypes.STRING,
    email: DataTypes.STRING,
    cargo: DataTypes.STRING
});

const  usuarios_sistema  = mysql.define('Usuarios_Sistema',{
    login: DataTypes.STRING,
    senha: DataTypes.STRING,
});

const  produtos  = mysql.define('Produtos',{
    nome: DataTypes.STRING,
    preco: DataTypes.DECIMAL,
    estoque: DataTypes.STRING
});

const  clientes  = mysql.define('Clientes',{
    nome: DataTypes.STRING,
    telefone: DataTypes.STRING,
    email: DataTypes.STRING,
    endereco: DataTypes.STRING
});

const  avaliacoes_produtos  = mysql.define('Avaliacoes_Produtos',{
    comentario: DataTypes.STRING,
    nota: DataTypes.INTEGER
});

const  vendas  = mysql.define('Vendas',{
    data_venda: DataTypes.DATE,
    total: DataTypes.DECIMAL,
});

const  itens_venda  = mysql.define('Itens_Venda',{
    preco_unitario: DataTypes.DECIMAL
});

const  compras  = mysql.define('Compras',{
    data_compra: DataTypes.DATE,
    total: DataTypes.DECIMAL
});

const  itens_compra  = mysql.define('Itens_Compra',{
    preco_unitario: DataTypes.DECIMAL
});

funcionarios.belongsTo(departamentos, { foreignKey: 'departamento_id' });
departamentos.hasMany(funcionarios, { foreignKey: 'departamento_id' });

usuarios_sistema.belongsTo(funcionarios, { foreignKey: 'funcionario_id' });
funcionarios.hasOne(usuarios_sistema, { foreignKey: 'funcionario_id' });

produtos.belongsTo(categorias, { foreignKey: 'categoria_id' });
categorias.hasMany(produtos, { foreignKey: 'categoria_id' });

produtos.belongsTo(tipos_ferramentas, { foreignKey: 'tipo_id' });
tipos_ferramentas.hasMany(produtos, { foreignKey: 'tipo_id' });

produtos.belongsTo(fornecedores, { foreignKey: 'fornecedor_id' });
fornecedores.hasMany(produtos, { foreignKey: 'fornecedor_id' });

avaliacoes_produtos.belongsTo(clientes, { foreignKey: 'cliente_id' });
clientes.hasMany(avaliacoes_produtos, { foreignKey: 'cliente_id' });

avaliacoes_produtos.belongsTo(produtos, { foreignKey: 'produto_id' });
produtos.hasMany(avaliacoes_produtos, { foreignKey: 'produto_id' });

vendas.belongsTo(clientes, { foreignKey: 'cliente_id' });
clientes.hasMany(vendas, { foreignKey: 'cliente_id' });

vendas.belongsTo(formas_pagamento, { foreignKey: 'forma_pagamento_id' });
formas_pagamento.hasMany(vendas, { foreignKey: 'forma_pagamento_id' });

itens_venda.belongsTo(vendas, { foreignKey: 'venda_id' });
vendas.hasMany(itens_venda, { foreignKey: 'venda_id' });

itens_venda.belongsTo(produtos, { foreignKey: 'produto_id' });
produtos.hasMany(itens_venda, { foreignKey: 'produto_id' });

compras.belongsTo(fornecedores, { foreignKey: 'fornecedor_id' });
fornecedores.hasMany(compras, { foreignKey: 'fornecedor_id' });

itens_compra.belongsTo(compras, { foreignKey: 'compra_id' });
compras.hasMany(itens_compra, { foreignKey: 'compra_id' });

itens_compra.belongsTo(produtos, { foreignKey: 'produto_id' });
produtos.hasMany(itens_compra, { foreignKey: 'produto_id' });



mysql.sync();

export {categorias, tipos_ferramentas,formas_pagamento,departamentos,fornecedores,funcionarios,usuarios_sistema,produtos,clientes,avaliacoes_produtos,vendas,itens_venda,compras,itens_compra };
