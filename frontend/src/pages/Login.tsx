import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Login(){

  const API_URL = import.meta.env.VITE_API_URL
  const [email,setEmail] = useState("")
  const [senha,setSenha] = useState("")
  const navegacao = useNavigate()

  async function Logar(evento:React.SubmitEvent<HTMLFormElement>){
    evento.preventDefault()

    try {
        const resposta = await axios.post(`${API_URL}/auth/login`,{
          email:email,
          senha:senha
        })
        setEmail("")
        setSenha("")
        alert(resposta.data.mensagem)
        sessionStorage.setItem("id_usuario",resposta.data.usuarioId)
        navegacao('/dashboard')
    } catch (error) {
        console.log(error)
    }
  }

  useEffect(()=>{
    document.title = "Tumemo - Login"
  },[])
  return(
    <Card className="absolute top-1/2 left-1/2 -translate-1/2 md:w-1/3">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Acesse sua conta!</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={Logar}>
          <div>
            <Label htmlFor="email">Digite seu Email:</Label>
            <Input onChange={e => setEmail(e.target.value)} id="email" placeholder="exemplo@exemplo.com" type="email"/>
          </div>
          <div>
            <Label htmlFor="senha">Digite sua Senha:</Label>
            <Input onChange={e => setSenha(e.target.value)} id="senha" placeholder="*************" type="password"/>
          </div>
          <Button type="submit" className={'w-full'}>Entrar</Button>
        </form>
        <div className="flex gap-2 mt-3">
          <p>Ainda não tem conta!</p>
          <Link to={'/cadastro'}>Clique aqui</Link>
        </div>
      </CardContent>
    </Card>
  )

}

export default Login