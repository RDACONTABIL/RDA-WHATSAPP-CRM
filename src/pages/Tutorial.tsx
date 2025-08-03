import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Play, 
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Maximize,
  CheckCircle,
  Clock,
  Star,
  BookOpen
} from "lucide-react"

export default function Tutorial() {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const tutorials = [
    {
      id: 1,
      title: "Introdução ao RDA WhatsApp CRM",
      duration: "3:45",
      completed: true,
      description: "Visão geral da extensão e principais funcionalidades"
    },
    {
      id: 2,
      title: "Configuração Inicial e QR Code",
      duration: "2:30",
      completed: true,
      description: "Como instalar e conectar seus WhatsApps"
    },
    {
      id: 3,
      title: "Usando o CRM Visual",
      duration: "5:20",
      completed: false,
      description: "Gerenciando leads no funil de vendas"
    },
    {
      id: 4,
      title: "Configurando Agentes de IA",
      duration: "4:15",
      completed: false,
      description: "Personalizando os 6 agentes setorizados"
    },
    {
      id: 5,
      title: "Sistema de Boletos Automático",
      duration: "3:50",
      completed: false,
      description: "Enviando boletos via WhatsApp automaticamente"
    },
    {
      id: 6,
      title: "Automações Avançadas",
      duration: "6:10",
      completed: false,
      description: "Disparos em massa e agendamentos"
    }
  ]

  const features = [
    {
      title: "CRM Visual Integrado",
      description: "Veja seus leads diretamente na interface do WhatsApp",
      icon: "🎯",
      tips: [
        "Arraste leads entre estágios",
        "Use etiquetas coloridas",
        "Adicione anotações privadas"
      ]
    },
    {
      title: "6 Agentes de IA",
      description: "Cada setor com sua própria inteligência artificial",
      icon: "🤖",
      tips: [
        "Configure palavras-chave",
        "Treine com suas respostas",
        "Ative/desative por setor"
      ]
    },
    {
      title: "Boletos Automáticos",
      description: "Envio mensal programado via WhatsApp",
      icon: "📋",
      tips: [
        "Cadastre clientes uma vez",
        "Envio no dia configurado",
        "Lembretes automáticos"
      ]
    },
    {
      title: "Múltiplos WhatsApps",
      description: "Até 5 números conectados simultaneamente",
      icon: "📱",
      tips: [
        "Um painel para todos",
        "Alternar entre contas",
        "Sincronização em tempo real"
      ]
    }
  ]

  const completedCount = tutorials.filter(t => t.completed).length
  const progressPercentage = (completedCount / tutorials.length) * 100

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tutorial Interativo</h1>
          <p className="text-muted-foreground">Aprenda a usar todas as funcionalidades do RDA WhatsApp CRM</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            {completedCount}/{tutorials.length} completos
          </Badge>
          <Button className="btn-gradient">
            <Star className="w-4 h-4 mr-2" />
            Certificado
          </Button>
        </div>
      </div>

      {/* Progress Overview */}
      <Card className="card-primary">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Seu Progresso</h3>
            <span className="text-2xl font-bold text-primary">{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-3 mb-4" />
          <p className="text-sm text-muted-foreground">
            Continue assistindo para desbloquear todas as funcionalidades
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player */}
        <Card className="card-primary lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="w-5 h-5 text-primary" />
              {tutorials[currentVideo].title}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {tutorials[currentVideo].description}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Video Player Mockup */}
            <div className="relative bg-gradient-primary rounded-lg aspect-video flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  {isPlaying ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </div>
                <p className="text-lg font-medium">Tutorial em Vídeo</p>
                <p className="text-sm opacity-80">Demonstração das Funcionalidades</p>
              </div>
            </div>

            {/* Video Controls */}
            <div className="flex items-center justify-between bg-accent/50 p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentVideo(Math.max(0, currentVideo - 1))}
                  disabled={currentVideo === 0}
                >
                  <SkipBack className="w-4 h-4" />
                </Button>
                
                <Button
                  size="sm"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="btn-primary"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentVideo(Math.min(tutorials.length - 1, currentVideo + 1))}
                  disabled={currentVideo === tutorials.length - 1}
                >
                  <SkipForward className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {tutorials[currentVideo].duration}
                </span>
                <Button variant="ghost" size="sm">
                  <Volume2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Maximize className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tutorial List */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Lista de Tutoriais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {tutorials.map((tutorial, index) => (
              <div
                key={tutorial.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  index === currentVideo 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-accent/50 hover:bg-accent'
                }`}
                onClick={() => setCurrentVideo(index)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {tutorial.completed ? (
                      <CheckCircle className="w-5 h-5 text-success" />
                    ) : (
                      <Clock className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium text-sm">{tutorial.title}</p>
                      <p className="text-xs opacity-80">{tutorial.duration}</p>
                    </div>
                  </div>
                  {index === currentVideo && (
                    <Play className="w-4 h-4" />
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="card-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="text-2xl">{feature.icon}</span>
                {feature.title}
              </CardTitle>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium text-sm text-foreground">Dicas importantes:</p>
                <ul className="space-y-1">
                  {feature.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Next Steps */}
      <Card className="card-gradient">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold text-foreground">Pronto para começar?</h3>
            <p className="text-muted-foreground">
              Agora que você conhece todas as funcionalidades, está na hora de colocar em prática!
            </p>
            <div className="flex justify-center gap-3">
              <Button className="btn-gradient">
                Conectar WhatsApp
              </Button>
              <Button variant="outline">
                Baixar Extensão
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}