import {Pool} from 'pg'
import 'dotenv/config'

const pool = new Pool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:String(process.env.DB_PASSWORD),
    database:process.env.DB_NAME,
    port:process.env.DB_PORT
})

const CriarUsuarios = async () =>{
    const query = `
        create table if not exists usuarios(
            id serial primary key,
            nome varchar(255),
            email text unique,
            senha varchar(255),
            dataCriacao timestamp default current_timestamp
        )
    `

    try {
        await pool.query(query)
        console.log("Tabela Usuarios Criada!")
    } catch (error) {
        console.log("Erro ao criar Tabela! "+error)
    }
}

const CriarTarefas = async () =>{
    const query = `
        create table if not exists tarefas(
            id serial primary key,
            nome varchar(255),
            descricao text,
            prioridade varchar(10),
            criadorId integer references usuarios(id),
            dataCriacao timestamp default current_timestamp
        )
    `

    try {
        await pool.query(query)
        console.log("Tabela Tarefas Criada!")
    } catch (error) {
        console.log("Erro ao criar Tabela! "+error)
    }
}

CriarUsuarios()
CriarTarefas()

export default pool