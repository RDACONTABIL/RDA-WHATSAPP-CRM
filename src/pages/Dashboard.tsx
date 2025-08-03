import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Bot,
  Clock,
  Target,
  Zap,
  CheckCircle
} from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Conversas Ativas",
      value: "127",
      change: "+12%",
      icon: MessageSquare,
      color: "text-primary"
    },
    {
      title: "Leads no Funil",
      value: "89",
      change: "+8%",
      icon: Target,
      color: "text-success"
    },
    {
      title: "Taxa de Conversão",
      value: "23.5%",
      change: "+5.2%",
      icon: TrendingUp,
      color: "text-warning"
    },
    {
      title: "Respostas da IA",
      value: "1,247",
      change: "+18%",
      icon: Bot,
      color: "text-primary"
    }
  ]

  const aiAgents = [
    { name: "Comercial", active: true, responses: 234 },
    { name: "Financeiro", active: true, responses: 156 },
    { name: "Suporte", active: true, responses: 189 },
    { name: "RH", active: false, responses: 0 },
    { name: "Marketing", active: true, responses: 78 },
    { name: "Vendas", active: true, responses: 312 }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do seu WhatsApp CRM com IA</p>
        </div>
        <Button className="btn-gradient">
          <Zap className="w-4 h-4 mr-2" />
          Conectar WhatsApp
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="card-primary hover:scale-105 transition-transform">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-success">
                  {stat.change} desde ontem
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Agents Status */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              Agentes de IA Setorizados
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiAgents.map((agent, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-accent/50">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${agent.active ? 'bg-success animate-pulse' : 'bg-muted'}`} />
                  <div>
                    <p className="font-medium text-foreground">{agent.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {agent.responses} respostas hoje
                    </p>
                  </div>
                </div>
                <Button 
                  variant={agent.active ? "secondary" : "default"} 
                  size="sm"
                >
                  {agent.active ? "Ativo" : "Ativar"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Atividade Recente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/50">
                <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Lead movido para "Proposta Enviada"
                  </p>
                  <p className="text-xs text-muted-foreground">Cliente: Maria Silva • 2 min atrás</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/50">
                <Bot className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    IA Comercial respondeu automaticamente
                  </p>
                  <p className="text-xs text-muted-foreground">Cliente: João Santos • 5 min atrás</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/50">
                <MessageSquare className="w-5 h-5 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Novo cliente iniciou conversa
                  </p>
                  <p className="text-xs text-muted-foreground">Cliente: Ana Costa • 8 min atrás</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Performance do Atendimento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tempo Médio de Resposta</span>
                <span className="font-medium text-foreground">2.3 min</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Satisfação do Cliente</span>
                <span className="font-medium text-foreground">94%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Resolução Automática</span>
                <span className="font-medium text-foreground">67%</span>
              </div>
              <Progress value={67} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}