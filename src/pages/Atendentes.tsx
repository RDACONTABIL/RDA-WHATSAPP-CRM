import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  UserPlus, 
  Search,
  MoreHorizontal,
  UserCheck,
  Clock,
  Phone,
  Mail,
  Building,
  Crown,
  Edit,
  Trash2,
  Settings
} from "lucide-react"

export default function Atendentes() {
  const [searchTerm, setSearchTerm] = useState("")

  const atendentes = [
    {
      id: 1,
      nome: "Maria Silva",
      email: "maria@empresa.com",
      telefone: "(11) 99999-1234",
      cargo: "Gerente Comercial",
      departamento: "Comercial",
      status: "online",
      avatar: "",
      conversas: 47,
      ultimaAtividade: "Agora",
      tipo: "admin"
    },
    {
      id: 2,
      nome: "João Santos",
      email: "joao@empresa.com",
      telefone: "(11) 99999-5678",
      cargo: "Analista Financeiro",
      departamento: "Financeiro",
      status: "online",
      avatar: "",
      conversas: 23,
      ultimaAtividade: "5 min",
      tipo: "operator"
    },
    {
      id: 3,
      nome: "Ana Costa",
      email: "ana@empresa.com",
      telefone: "(11) 99999-9012",
      cargo: "Especialista em Suporte",
      departamento: "Suporte",
      status: "away",
      avatar: "",
      conversas: 31,
      ultimaAtividade: "15 min",
      tipo: "operator"
    },
    {
      id: 4,
      nome: "Pedro Lima",
      email: "pedro@empresa.com",
      telefone: "(11) 99999-3456",
      cargo: "Coordenador de Vendas",
      departamento: "Vendas",
      status: "offline",
      avatar: "",
      conversas: 0,
      ultimaAtividade: "2h",
      tipo: "operator"
    }
  ]

  const departamentos = [
    { nome: "Comercial", atendentes: 12, cor: "bg-blue-500" },
    { nome: "Financeiro", atendentes: 8, cor: "bg-green-500" },
    { nome: "Suporte", atendentes: 15, cor: "bg-purple-500" },
    { nome: "Vendas", atendentes: 10, cor: "bg-orange-500" },
    { nome: "RH", atendentes: 3, cor: "bg-pink-500" },
    { nome: "Marketing", atendentes: 6, cor: "bg-indigo-500" }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'away': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'Online'
      case 'away': return 'Ausente'
      case 'offline': return 'Offline'
      default: return 'Desconhecido'
    }
  }

  const filteredAtendentes = atendentes.filter(atendente =>
    atendente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    atendente.departamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
    atendente.cargo.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Atendentes</h1>
          <p className="text-muted-foreground">Gerencie sua equipe de atendimento por departamentos</p>
        </div>
        <Button className="btn-gradient">
          <UserPlus className="w-4 h-4 mr-2" />
          Novo Atendente
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="card-primary">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Buscar atendentes..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Todos</Button>
              <Button variant="outline">Online</Button>
              <Button variant="outline">Offline</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Departments Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {departamentos.map((dept, index) => (
          <Card key={index} className="card-primary hover:scale-105 transition-transform cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className={`w-3 h-3 rounded-full ${dept.cor} mx-auto mb-2`} />
              <p className="font-medium text-foreground">{dept.nome}</p>
              <p className="text-sm text-muted-foreground">{dept.atendentes} atendentes</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Atendentes List */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Equipe de Atendimento</span>
            <Badge variant="secondary">{filteredAtendentes.length} atendentes</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAtendentes.map((atendente) => (
              <div key={atendente.id} className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={atendente.avatar} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {atendente.nome.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${getStatusColor(atendente.status)}`} />
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{atendente.nome}</h3>
                      {atendente.tipo === 'admin' && (
                        <Crown className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{atendente.cargo}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Building className="w-3 h-3" />
                        {atendente.departamento}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        {atendente.telefone}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        {atendente.email}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{atendente.conversas}</p>
                    <p className="text-xs text-muted-foreground">Conversas</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(atendente.status)}`} />
                      <span className="text-sm font-medium text-foreground">
                        {getStatusText(atendente.status)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Clock className="w-3 h-3" />
                      {atendente.ultimaAtividade}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="text-lg">Configuração Rápida</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <UserPlus className="w-4 h-4 mr-2" />
              Adicionar Atendente
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Building className="w-4 h-4 mr-2" />
              Criar Departamento
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Permissões
            </Button>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="text-lg">Estatísticas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Atendentes:</span>
              <span className="font-medium text-foreground">50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Online Agora:</span>
              <span className="font-medium text-success">23</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Departamentos:</span>
              <span className="font-medium text-foreground">6</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Média/Departamento:</span>
              <span className="font-medium text-foreground">8.3</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="text-lg">Escalas de Trabalho</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Expediente Atual:</p>
              <p className="text-sm text-muted-foreground">Segunda a Sexta: 8h às 18h</p>
              <p className="text-sm text-muted-foreground">Sábado: 8h às 12h</p>
            </div>
            <Button variant="outline" className="w-full" size="sm">
              Configurar Horários
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}