import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Users, 
  Filter,
  Plus,
  MoreHorizontal,
  Phone,
  Mail,
  Calendar,
  Star,
  Edit,
  Trash2
} from "lucide-react"

export default function CRM() {
  const [selectedStage, setSelectedStage] = useState<string | null>(null)

  const stages = [
    { 
      id: 'leads', 
      name: 'Novos Leads', 
      color: 'bg-blue-500', 
      count: 23,
      clients: [
        { name: 'Maria Silva', phone: '(11) 99999-1234', lastContact: '2 min', priority: 'high', value: 'R$ 2.500' },
        { name: 'João Santos', phone: '(11) 99999-5678', lastContact: '1h', priority: 'medium', value: 'R$ 1.800' },
        { name: 'Ana Costa', phone: '(11) 99999-9012', lastContact: '3h', priority: 'low', value: 'R$ 950' }
      ]
    },
    { 
      id: 'contact', 
      name: 'Primeiro Contato', 
      color: 'bg-yellow-500', 
      count: 18,
      clients: [
        { name: 'Pedro Lima', phone: '(11) 99999-3456', lastContact: '30min', priority: 'high', value: 'R$ 3.200' },
        { name: 'Carla Oliveira', phone: '(11) 99999-7890', lastContact: '2h', priority: 'medium', value: 'R$ 2.100' }
      ]
    },
    { 
      id: 'qualified', 
      name: 'Qualificados', 
      color: 'bg-orange-500', 
      count: 12,
      clients: [
        { name: 'Roberto Silva', phone: '(11) 99999-2468', lastContact: '1h', priority: 'high', value: 'R$ 4.500' },
        { name: 'Fernanda Costa', phone: '(11) 99999-1357', lastContact: '4h', priority: 'medium', value: 'R$ 2.800' }
      ]
    },
    { 
      id: 'proposal', 
      name: 'Proposta Enviada', 
      color: 'bg-purple-500', 
      count: 8,
      clients: [
        { name: 'Carlos Mendes', phone: '(11) 99999-9753', lastContact: '6h', priority: 'high', value: 'R$ 6.200' }
      ]
    },
    { 
      id: 'negotiation', 
      name: 'Negociação', 
      color: 'bg-indigo-500', 
      count: 5,
      clients: [
        { name: 'Juliana Pereira', phone: '(11) 99999-8642', lastContact: '1d', priority: 'high', value: 'R$ 8.500' }
      ]
    },
    { 
      id: 'closed', 
      name: 'Fechados', 
      color: 'bg-green-500', 
      count: 31,
      clients: [
        { name: 'Lucas Rodrigues', phone: '(11) 99999-7531', lastContact: '2d', priority: 'low', value: 'R$ 5.200' },
        { name: 'Mariana Alves', phone: '(11) 99999-9641', lastContact: '1d', priority: 'low', value: 'R$ 3.800' }
      ]
    }
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">CRM Visual</h1>
          <p className="text-muted-foreground">Funil de vendas interativo com dados do WhatsApp</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
          <Button className="btn-gradient">
            <Plus className="w-4 h-4 mr-2" />
            Novo Lead
          </Button>
        </div>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stages.map((stage) => (
          <Card key={stage.id} className="card-primary cursor-pointer hover:scale-105 transition-transform">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stage.name}</p>
                  <p className="text-2xl font-bold text-foreground">{stage.count}</p>
                </div>
                <div className={`w-3 h-3 rounded-full ${stage.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pipeline Kanban */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 min-h-[600px]">
        {stages.map((stage) => (
          <Card key={stage.id} className="card-primary">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                  {stage.name}
                </div>
                <Badge variant="secondary">{stage.count}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stage.clients.map((client, index) => (
                <Card key={index} className="p-3 bg-accent/50 hover:bg-accent cursor-pointer transition-colors">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-sm text-foreground">{client.name}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <Phone className="w-3 h-3" />
                          {client.phone}
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(client.priority)}`} />
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Último contato: {client.lastContact}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {client.value}
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <MoreHorizontal className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
              
              <Button 
                variant="ghost" 
                className="w-full text-muted-foreground hover:text-foreground border-2 border-dashed border-border"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Lead
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="text-lg">Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="w-4 h-4 mr-2" />
              Importar Contatos
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Mail className="w-4 h-4 mr-2" />
              Disparo em Massa
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Agendar Follow-up
            </Button>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="text-lg">Anotações Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea 
              placeholder="Digite suas anotações sobre leads, reuniões ou ideias..."
              className="min-h-[120px] resize-none"
            />
            <Button className="w-full mt-3" size="sm">
              Salvar Anotação
            </Button>
          </CardContent>
        </Card>

        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="text-lg">Metas do Mês</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Vendas Realizadas</span>
                <span className="font-medium">31/40</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '77.5%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Novos Leads</span>
                <span className="font-medium">127/150</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: '84.7%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}