import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { 
  Bot, 
  Zap,
  Settings,
  MessageSquare,
  TrendingUp,
  Users,
  DollarSign,
  HeartHandshake,
  Briefcase,
  Play,
  Pause,
  BarChart3
} from "lucide-react"

export default function AI() {
  const [activeAgents, setActiveAgents] = useState<{ [key: string]: boolean }>({
    comercial: true,
    financeiro: true,
    suporte: true,
    rh: false,
    marketing: true,
    vendas: true
  })

  const agents = [
    {
      id: 'comercial',
      name: 'Agente Comercial',
      icon: TrendingUp,
      description: 'Especialista em vendas e negociação',
      responses: 234,
      accuracy: 94,
      keywords: ['preço', 'produto', 'orçamento', 'comprar'],
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'financeiro',
      name: 'Agente Financeiro',
      icon: DollarSign,
      description: 'Gestão de cobranças e pagamentos',
      responses: 156,
      accuracy: 91,
      keywords: ['boleto', 'pagamento', 'fatura', 'cobrança'],
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      id: 'suporte',
      name: 'Agente de Suporte',
      icon: HeartHandshake,
      description: 'Atendimento e resolução de problemas',
      responses: 189,
      accuracy: 96,
      keywords: ['problema', 'ajuda', 'suporte', 'dúvida'],
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'rh',
      name: 'Agente de RH',
      icon: Users,
      description: 'Recursos humanos e recrutamento',
      responses: 0,
      accuracy: 0,
      keywords: ['vaga', 'emprego', 'currículo', 'entrevista'],
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'marketing',
      name: 'Agente de Marketing',
      icon: Briefcase,
      description: 'Campanhas e relacionamento',
      responses: 78,
      accuracy: 88,
      keywords: ['campanha', 'promoção', 'novidade', 'evento'],
      color: 'text-pink-500',
      bgColor: 'bg-pink-50'
    },
    {
      id: 'vendas',
      name: 'Agente de Vendas',
      icon: Zap,
      description: 'Conversão e fechamento',
      responses: 312,
      accuracy: 97,
      keywords: ['fechar', 'desconto', 'contrato', 'proposta'],
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-50'
    }
  ]

  const toggleAgent = (agentId: string) => {
    setActiveAgents(prev => ({
      ...prev,
      [agentId]: !prev[agentId]
    }))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Central de IA</h1>
          <p className="text-muted-foreground">6 agentes virtuais especializados por setor</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configurar IA
          </Button>
          <Button className="btn-gradient">
            <Bot className="w-4 h-4 mr-2" />
            Treinar Agentes
          </Button>
        </div>
      </div>

      {/* AI Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total de Respostas</p>
                <p className="text-2xl font-bold text-foreground">1.247</p>
              </div>
              <MessageSquare className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Precisão Média</p>
                <p className="text-2xl font-bold text-foreground">94%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Agentes Ativos</p>
                <p className="text-2xl font-bold text-foreground">5/6</p>
              </div>
              <Bot className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tempo Economizado</p>
                <p className="text-2xl font-bold text-foreground">12.3h</p>
              </div>
              <Zap className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => {
          const Icon = agent.icon
          const isActive = activeAgents[agent.id]
          
          return (
            <Card key={agent.id} className={`card-primary ${isActive ? 'ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${agent.bgColor}`}>
                      <Icon className={`w-6 h-6 ${agent.color}`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{agent.description}</p>
                    </div>
                  </div>
                  <Switch 
                    checked={isActive}
                    onCheckedChange={() => toggleAgent(agent.id)}
                  />
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Performance Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-accent/50 rounded-lg">
                    <p className="text-2xl font-bold text-foreground">{agent.responses}</p>
                    <p className="text-xs text-muted-foreground">Respostas</p>
                  </div>
                  <div className="text-center p-3 bg-accent/50 rounded-lg">
                    <p className="text-2xl font-bold text-foreground">{agent.accuracy}%</p>
                    <p className="text-xs text-muted-foreground">Precisão</p>
                  </div>
                </div>

                {/* Keywords */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Palavras-chave ativas:</p>
                  <div className="flex flex-wrap gap-2">
                    {agent.keywords.map((keyword, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    disabled={!isActive}
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Configurar
                  </Button>
                  <Button 
                    variant={isActive ? "secondary" : "default"}
                    size="sm"
                    onClick={() => toggleAgent(agent.id)}
                  >
                    {isActive ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Ativar
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Training */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-primary">
          <CardHeader>
            <CardTitle>Treinamento Rápido</CardTitle>
            <p className="text-sm text-muted-foreground">
              Adicione novas respostas para melhorar a IA
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Pergunta do Cliente:</label>
              <Input 
                placeholder="Ex: Qual é o prazo de entrega?"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Resposta Padrão:</label>
              <Textarea 
                placeholder="Ex: Nosso prazo de entrega é de 5-7 dias úteis para todo o Brasil..."
                className="mt-1 min-h-[100px]"
              />
            </div>
            <Button className="w-full">
              <Bot className="w-4 h-4 mr-2" />
              Treinar IA
            </Button>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardHeader>
            <CardTitle>Configurações Globais</CardTitle>
            <p className="text-sm text-muted-foreground">
              Ajustes gerais para todos os agentes
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Modo Automático</p>
                <p className="text-sm text-muted-foreground">Responder automaticamente</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Aprendizado Contínuo</p>
                <p className="text-sm text-muted-foreground">IA aprende com conversas</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Aprovação Manual</p>
                <p className="text-sm text-muted-foreground">Revisar antes de enviar</p>
              </div>
              <Switch />
            </div>

            <div className="pt-4 border-t border-border">
              <label className="text-sm font-medium text-foreground">Delay entre respostas (segundos):</label>
              <Input 
                type="number"
                defaultValue="2"
                min="1"
                max="10"
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}