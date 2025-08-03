import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Bot, 
  Send,
  Plus,
  Settings,
  Copy,
  Trash2,
  Edit,
  MessageSquare,
  Zap,
  Star,
  Users,
  TrendingUp,
  Heart,
  Brain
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

export function ChatGPTAssistant() {
  const [message, setMessage] = useState("")
  const [chatHistory, setChatHistory] = useState<Array<{role: 'user' | 'assistant', content: string}>>([])
  const [selectedBot, setSelectedBot] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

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

  const generateResponse = async () => {
    if (!message.trim()) return

    setIsGenerating(true)
    
    // Simula resposta do ChatGPT
    const botPersonality = selectedBot 
      ? userChatbots.find(bot => bot.id === selectedBot)?.personality 
      : 'Assistente profissional e prestativo'

    // Aqui seria integração real com OpenAI API
    setTimeout(() => {
      const response = `Como ${botPersonality?.toLowerCase()}, sugiro responder: "Olá! Entendo sua necessidade. Vamos resolver isso da melhor forma possível. ${message.includes('preço') ? 'Temos condições especiais que podem se encaixar no seu orçamento.' : message.includes('problema') ? 'Vou analisar seu caso e encontrar a solução ideal.' : 'Estou aqui para ajudar você com tudo que precisar.'}" - Essa abordagem mantém o tom ${botPersonality?.toLowerCase()} e direciona para uma solução.`
      
      setChatHistory(prev => [
        ...prev,
        { role: 'user', content: message },
        { role: 'assistant', content: response }
      ])
      
      setMessage("")
      setIsGenerating(false)
    }, 1500)
  }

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
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="w-80 h-full bg-card border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">ChatGPT Assistant</h3>
            <p className="text-xs text-muted-foreground">Ajuda para respostas</p>
          </div>
        </div>
      </div>

      {/* Meus Chatbots */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-foreground">Meus Chatbots</h4>
          <Badge variant="secondary">{userChatbots.length}/5</Badge>
        </div>
        
        <div className="space-y-2">
          {userChatbots.map((bot) => {
            const Icon = bot.icon
            return (
              <div
                key={bot.id}
                className={`p-2 rounded-lg cursor-pointer transition-colors ${
                  selectedBot === bot.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-accent/50 hover:bg-accent'
                }`}
                onClick={() => setSelectedBot(selectedBot === bot.id ? null : bot.id)}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${selectedBot === bot.id ? 'text-primary-foreground' : bot.color}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{bot.name}</p>
                    <p className="text-xs opacity-80">{bot.responses} respostas</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {userChatbots.length < 5 && (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full mt-3"
            onClick={() => {/* Toggle form */}}
          >
            <Plus className="w-4 h-4 mr-2" />
            Criar Chatbot
          </Button>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 p-4 space-y-3 overflow-y-auto">
          {chatHistory.length === 0 && (
            <div className="text-center py-8">
              <Bot className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Digite uma mensagem do cliente para receber sugestões de resposta
              </p>
            </div>
          )}
          
          {chatHistory.map((msg, index) => (
            <div key={index} className="space-y-2">
              {msg.role === 'user' && (
                <div className="bg-primary/10 p-3 rounded-lg">
                  <p className="text-sm text-foreground">{msg.content}</p>
                </div>
              )}
              
              {msg.role === 'assistant' && (
                <div className="bg-accent/50 p-3 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Bot className="w-4 h-4 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{msg.content}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 h-6 text-xs"
                        onClick={() => copyToClipboard(msg.content)}
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Copiar
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {isGenerating && (
            <div className="bg-accent/50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-primary animate-pulse" />
                <p className="text-sm text-muted-foreground">Gerando resposta...</p>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border">
          {selectedBot && (
            <div className="mb-3 p-2 bg-primary/10 rounded-lg">
              <p className="text-xs text-primary font-medium">
                Usando: {userChatbots.find(bot => bot.id === selectedBot)?.name}
              </p>
            </div>
          )}
          
          <div className="flex gap-2">
            <Input
              placeholder="Cole a mensagem do cliente..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && generateResponse()}
              className="flex-1"
            />
            <Button 
              onClick={generateResponse}
              disabled={!message.trim() || isGenerating}
              className="btn-primary"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-2 mt-2">
            <Button variant="outline" size="sm" className="text-xs">
              Formal
            </Button>
            <Button variant="outline" size="sm" className="text-xs">
              Amigável
            </Button>
            <Button variant="outline" size="sm" className="text-xs">
              Vendas
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}