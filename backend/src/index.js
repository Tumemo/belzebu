import express from 'express'
import pool from './db.js'
import cors from 'cors'
import bcrypt from 'bcrypt'

const app = express()

app.use(express.json())
app.use(cors())

app.get('/', (req,res)=>{
    res.send("Api rodando!")
})


//CRUD tarefas

app.get('/tarefas/:id',async (req,res) =>{
    const {id} = req.params
    try {
        const resposta = await pool.query("select * from tarefas where criadorId = $1",[id])
        res.status(200).json(resposta.rows)
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem:"Erro ao listar tarefas!"})
    }
})

app.post('/tarefas',async (req,res)=>{
    const {nome,descricao,prioridade,criadorId} = req.body

    try {
        await pool.query("insert into tarefas(nome,descricao,prioridade,criadorId) values ($1,$2,$3,$4)",[nome,descricao,prioridade,criadorId])
        res.status(201).json({mensagem:"Tarefa adicionada com sucesso!"})
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem:"Erro ao criar tarefa!"})
    }
})

app.delete('/tarefas/:id', async (req,res) =>{
    const {id} = req.params

    try {
        await pool.query("delete from tarefas where id = $1",[id])
        res.status(204).json({mensagem:"Tarefa deletada com sucesso!"})
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem:"Erro ao deletar tarefa!"})
    }
})
//CRUD usuarios

app.get("/usuarios",async (req,res)=>{
    try {
        const resposta = await pool.query("select id,nome,email,datacriacao from usuarios")
        res.status(200).json(resposta.rows)
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem:"Erro ao listar Usuarios"})
    }
})

app.post("/usuarios",async (req,res) =>{
    const {nome,email,senha} = req.body

    try {
        const senhaHash = await bcrypt.hash(senha,10)
        await pool.query("insert into usuarios(nome,email,senha) values ($1,$2,$3)",[nome,email,senhaHash])
        res.status(201).json({mensagem:"Usuário Criado com sucesso!"}) 
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem:"Erro ao criar Usuário!"})
    }
})
//Login

app.post('/auth/login', async (req,res) =>{
    const {email,senha} = req.body

    try {
        const resposta = await pool.query("select * from usuarios where email = $1",[email])
        if (resposta.rows.length === 0){
            return res.status(404).json({mensagem:"Usuario nao encontrado!"})
        }

        const usuario = resposta.rows[0]
        const senhaValida = await bcrypt.compare(senha,usuario.senha)

        if(senhaValida){
            return res.status(200).json({mensagem:"Login Efetuado com sucesso!",usuarioId:usuario.id})
        }
        res.status(400).json({mensagem:"Email ou senha invalidos!"})
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem:"Erro ao fazer login!"})
    }
})


app.listen(3001, ()=>{
    console.log("Servidor rodando em http://localhost:3001")
})