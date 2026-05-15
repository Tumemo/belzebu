import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"
import axios from 'axios'
import { useEffect, useState } from "react"

function Cadastro(){

  const API_URL = import.meta.env.VITE_API_URL
  const [nome,setNome] = useState("")
  const [email,setEmail] = useState("")
  const [senha,setSenha] = useState("")

  async function CriarConta(evento:React.SubmitEvent<HTMLFormElement>){
    evento.preventDefault()

    try {
      const resposta = await axios.post(`${API_URL}/usuarios`,{
        nome:nome,
        email:email,
        senha:senha
      })
      setNome("")
      setEmail("")
      setSenha("")
      alert(resposta.data.mensagem)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
      document.title = "Tumemo - Cadastro"
    },[])

  return(
    <Card className="absolute top-1/2 left-1/2 -translate-1/2 md:w-1/3">
      <CardHeader>
        <CardTitle>Cadastro</CardTitle>
        <CardDescription>Crie sua conta!</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={CriarConta}>
          <div>
            <Label htmlFor="nome">Digite seu Nome:</Label>
            <Input onChange={e => setNome(e.target.value)} id="nome" placeholder="Fulano de tal" type="text"/>
          </div>
          <div>
            <Label htmlFor="email">Digite seu Email:</Label>
            <Input onChange={e => setEmail(e.target.value)} id="email" placeholder="exemplo@exemplo.com" type="email"/>
          </div>
          <div>
            <Label htmlFor="senha">Digite sua Senha:</Label>
            <Input onChange={e => setSenha(e.target.value)} id="senha" placeholder="*************" type="password"/>
          </div>
          <Button type="submit" className={'w-full'}>Criar Conta</Button>
        </form>
        <div className="flex gap-2 mt-3">
          <p>Já tem conta!</p>
          <Link to={'/'}>Clique aqui</Link>
        </div>
      </CardContent>
    </Card>
  )

}

export default Cadastro