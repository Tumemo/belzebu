import { Button, buttonVariants } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { PlusCircle, Trash } from "lucide-react"
import { useEffect, useState } from "react"


interface TipoTarefas{
  id:number,
  nome:string,
  descricao:string,
  prioridade:string,
}

function Dasboard(){

  const API_URL = import.meta.env.VITE_API_URL
  const [nome,setNome] = useState("")
  const [descricao,setDescricao] = useState("")
  const [prioridade,setPrioridade] = useState<string | null>()
  const usuarioId = sessionStorage.getItem("id_usuario")

  async function BuscarTarefas(){
    try {
      const resposta = await axios.get(`${API_URL}/tarefas/${usuarioId}`)
      return resposta.data
    } catch (error) {
      console.log(error)
    }
  }

  const {data,isError, isLoading} = useQuery({
    queryKey:["tarefas"],
    queryFn:BuscarTarefas
  })

  async function CriarTarefa(evento:React.SubmitEvent<HTMLFormElement>){
    evento.preventDefault()

    try {
      const resposta = await axios.post(`${API_URL}/tarefas`,{
        nome:nome,
        descricao:descricao,
        prioridade:prioridade,
        criadorId: usuarioId
      })
      setNome("")
      setDescricao("")
      setPrioridade("")
      alert(resposta.data.mensagem)
    } catch (error) {
      console.log(error)
    }
  }

  async function DeletarTarefa(id:number){
    try {
      await axios.delete(`${API_URL}/tarefas/${id}`)
      alert("Tarefa deletada com sucesso!")
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    document.title = "Tumemo - Dashboard"
  },[])
  return(
    <main className="p-5 flex flex-col space-y-4">
      <section className="flex justify-between">
        <h2>Tarefas</h2>
        <Dialog>
          <DialogTrigger className={buttonVariants({variant:'default'})}><PlusCircle/>Nova Tarefa</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nova Tarefa</DialogTitle>
            </DialogHeader>
            <form onSubmit={CriarTarefa}>
              <div>
                <Label htmlFor="nome">Digite o nome da sua tarefa:</Label>  
                <Input onChange={e => setNome(e.target.value)} id="nome" placeholder="Ex: Fazer compras" type="text"/>
              </div> 
              <div>
                <Label htmlFor="descricao">Digite a descrição da sua tarefa:</Label>  
                <Textarea onChange={e => setDescricao(e.target.value)} id="descricao" placeholder="Ex: Comprar maça, banana..."/>
              </div>
              <div>
                <Select value={prioridade} onValueChange={setPrioridade}>
                  <SelectTrigger>
                    <SelectValue placeholder="Escolha a prioridade"/>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Prioridade</SelectLabel>
                      <SelectItem value={"Baixa"}>Baixa</SelectItem>
                      <SelectItem value={"Media"}>Media</SelectItem>
                      <SelectItem value={"Alta"}>Alta</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <DialogClose className={buttonVariants({variant:"secondary"})}>Cancelar</DialogClose>
                <Button type="submit">Adicionar</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </section>
      <section>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Prioridade</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
              {isError && 
                <TableRow>
                  <TableCell colSpan={5} className="text-center">Erro ao carregar tarefas!</TableCell>
                </TableRow>}
              {isLoading && 
                <TableRow>
                  <TableCell colSpan={5} className="text-center">Carregando dados...</TableCell>
                </TableRow>
              }
              {data?.map((tarefa:TipoTarefas,index:number) =>
                <TableRow key={tarefa.id}>
                  <TableCell>{index+1}</TableCell>
                  <TableCell>{tarefa.nome}</TableCell>
                  <TableCell>{tarefa.descricao}</TableCell>
                  <TableCell>{tarefa.prioridade}</TableCell>
                  <TableCell className="flex gap-2">
                    {/* <Button><Edit/> Editar</Button> */}
                    <Button variant={'destructive'} onClick={()=> DeletarTarefa(tarefa.id)}><Trash/>Excluir</Button>
                  </TableCell>
                </TableRow>
              )}
          </TableBody>
        </Table>
      </section>
    </main>
  )

}

export default Dasboard