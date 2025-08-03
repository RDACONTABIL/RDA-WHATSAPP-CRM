import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ChatGPTAssistant } from "@/components/ChatGPTAssistant"
import { 
  MessageSquare,
  Bot,
  Plus,
  Users,
  Settings,
  Zap,
  Star,
  TrendingUp,
  Heart,
  Brain,
  Smartphone,
  Send
} from "lucide-react"

interface Chatbot {
  id: string
  name: string
  description: string
  personality: string
  icon: any
  color: string
  responses: number
}

export default function WhatsAppSimulator() {
  const [showChatGPT, setShowChatGPT] = useState(true)
  const [newBotDialog, setNewBotDialog] = useState(false)
  const [userChatbots, setUserChatbots] = useState<Chatbot[]>([
    {
      id: '1',
      name: 'Vendedor Pro',
      description: 'Especialista em fechamento de vendas',
      personality: 'Persuasivo, carismático e focado em resultados',
      icon: TrendingUp,
      color: 'text-green-500',
      responses: 234
    },
    {
      id: '2',
      name: 'Suporte Amigo',
      description: 'Atendimento empático e solucionador',
      personality: 'Empático, paciente e prestativo',
      icon: Heart,
      color: 'text-red-500',
      responses: 156
    },
    {
      id: '3',
      name: 'Consultor Técnico',
      description: 'Expert em produtos e soluções',
      personality: 'Analítico, detalhista e informativo',
      icon: Brain,
      color: 'text-purple-500',
      responses: 89
    }
  ])

  const [newBotForm, setNewBotForm] = useState({
    name: '',
    description: '',
    personality: ''
  })

  const conversations = [
    {
      id: 1,
      name: "Maria Silva",
      lastMessage: "Gostaria de saber mais sobre os preços",
      time: "14:32",
      unread: 2,
      avatar: "M"
    },
    {
      id: 2,
      name: "João Santos",
      lastMessage: "Quando posso receber o produto?",
      time: "14:28",
      unread: 0,
      avatar: "J"
    },
    {
      id: 3,
      name: "Ana Costa",
      lastMessage: "Preciso de ajuda com meu pedido",
      time: "14:15",
      unread: 1,
      avatar: "A"
    }
  ]

  const createNewBot = () => {
    if (userChatbots.length >= 5) return

    const newBot: Chatbot = {
      id: Date.now().toString(),
      name: newBotForm.name,
      description: newBotForm.description,
      personality: newBotForm.personality,
      icon: Bot,
      color: 'text-blue-500',
      responses: 0
    }

    setUserChatbots([...userChatbots, newBot])
    setNewBotForm({ name: '', description: '', personality: '' })
    setNewBotDialog(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">WhatsApp + ChatGPT</h1>
          <p className="text-muted-foreground">Assistente IA integrado para atendimento</p>
        </div>
        <Button 
          className="btn-gradient"
          onClick={() => setShowChatGPT(!showChatGPT)}
        >
          <Bot className="w-4 h-4 mr-2" />
          {showChatGPT ? 'Ocultar' : 'Mostrar'} ChatGPT
        </Button>
      </div>

      {/* WhatsApp Interface Simulation */}
      <div className="flex h-[600px] bg-card rounded-lg border border-border overflow-hidden">
        {/* WhatsApp Sidebar */}
        <div className="w-80 border-r border-border">
          {/* WhatsApp Header */}
          <div className="h-16 bg-primary text-primary-foreground px-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold">WhatsApp Business</h3>
              <p className="text-xs opacity-90">RDA CRM Integrado</p>
            </div>
          </div>

          {/* Conversations List */}
          <div className="h-full overflow-y-auto">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className="p-4 border-b border-border hover:bg-accent cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-semibold text-primary">{conv.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-medium text-foreground">{conv.name}</h4>
                      <span className="text-xs text-muted-foreground">{conv.time}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <Badge className="bg-primary text-primary-foreground ml-2">
                          {conv.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="h-16 bg-accent/50 border-b border-border px-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="font-semibold text-primary">M</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Maria Silva</h3>
                <p className="text-xs text-muted-foreground">Online</p>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowChatGPT(!showChatGPT)}
            >
              <Bot className="w-4 h-4 mr-2" />
              ChatGPT
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-gray-50/50">
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                <p className="text-sm">Olá! Gostaria de saber mais sobre os preços dos seus produtos.</p>
                <span className="text-xs text-muted-foreground">14:30</span>
              </div>
            </div>
            
            <div className="flex justify-end">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-xs">
                <p className="text-sm">Olá Maria! Claro, ficarei feliz em ajudar. Que tipo de produto você tem interesse?</p>
                <span className="text-xs opacity-80">14:31</span>
              </div>
            </div>
            
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                <p className="text-sm">Estou procurando uma solução completa para minha empresa. Vocês têm algum pacote?</p>
                <span className="text-xs text-muted-foreground">14:32</span>
              </div>
            </div>
            
            {/* ChatGPT suggestion */}
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">Sugestão do ChatGPT</span>
              </div>
              <p className="text-sm text-gray-700">
                "Perfeito! Temos pacotes empresariais personalizados. Posso fazer uma proposta baseada no tamanho da sua equipe e necessidades específicas. Quantas pessoas trabalham na sua empresa?"
              </p>
              <Button size="sm" className="mt-2" variant="outline">
                <Send className="w-3 h-3 mr-1" />
                Usar resposta
              </Button>
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input placeholder="Digite sua mensagem..." className="flex-1" />
              <Button className="btn-primary">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* ChatGPT Assistant Panel */}
        {showChatGPT && <ChatGPTAssistant />}
      </div>

      {/* Manage Chatbots */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              Gerenciar Chatbots Personalizados
            </span>
            <Badge variant="secondary">{userChatbots.length}/5</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {userChatbots.map((bot) => {
              const Icon = bot.icon
              return (
                <Card key={bot.id} className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className={`w-6 h-6 ${bot.color}`} />
                    <div>
                      <h4 className="font-medium text-foreground">{bot.name}</h4>
                      <p className="text-xs text-muted-foreground">{bot.responses} respostas</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{bot.description}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Settings className="w-3 h-3 mr-1" />
                      Editar
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>

          {userChatbots.length < 5 && (
            <Dialog open={newBotDialog} onOpenChange={setNewBotDialog}>
              <DialogTrigger asChild>
                <Button className="btn-gradient">
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Novo Chatbot ({userChatbots.length}/5)
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar Novo Chatbot</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Nome do Chatbot:</label>
                    <Input
                      value={newBotForm.name}
                      onChange={(e) => setNewBotForm({...newBotForm, name: e.target.value})}
                      placeholder="Ex: Vendedor Expert"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Descrição:</label>
                    <Input
                      value={newBotForm.description}
                      onChange={(e) => setNewBotForm({...newBotForm, description: e.target.value})}
                      placeholder="Ex: Especialista em fechamento de vendas"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Personalidade/Estilo:</label>
                    <Textarea
                      value={newBotForm.personality}
                      onChange={(e) => setNewBotForm({...newBotForm, personality: e.target.value})}
                      placeholder="Ex: Persuasivo, carismático, focado em resultados, usa linguagem formal mas amigável..."
                      className="mt-1 min-h-[80px]"
                    />
                  </div>
                  
                  <Button 
                    onClick={createNewBot}
                    disabled={!newBotForm.name || !newBotForm.description || !newBotForm.personality}
                    className="w-full btn-primary"
                  >
                    Criar Chatbot
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </CardContent>
      </Card>
    </div>
  )
}