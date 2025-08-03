import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { 
  Settings, 
  Smartphone,
  MessageSquare,
  Clock,
  Shield,
  Palette,
  Bell,
  Download,
  Upload,
  RefreshCw,
  QrCode
} from "lucide-react"

export default function Configuracoes() {
  const [autoResponse, setAutoResponse] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const whatsappAccounts = [
    { number: "+55 11 99999-1234", name: "Vendas Principal", status: "connected", avatar: "" },
    { number: "+55 11 99999-5678", name: "Suporte Técnico", status: "connected", avatar: "" },
    { number: "+55 11 99999-9012", name: "Financeiro", status: "connected", avatar: "" },
    { number: "+55 11 99999-3456", name: "Comercial", status: "disconnected", avatar: "" },
    { number: "+55 11 99999-7890", name: "Marketing", status: "connected", avatar: "" }
  ]

  const getStatusColor = (status: string) => {
    return status === 'connected' ? 'bg-green-500' : 'bg-red-500'
  }

  const getStatusText = (status: string) => {
    return status === 'connected' ? 'Conectado' : 'Desconectado'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground">Personalize o RDA WhatsApp CRM para sua empresa</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exportar Config
          </Button>
          <Button className="btn-gradient">
            <Upload className="w-4 h-4 mr-2" />
            Backup
          </Button>
        </div>
      </div>

      {/* WhatsApp Connections */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-primary" />
            Contas WhatsApp ({whatsappAccounts.filter(acc => acc.status === 'connected').length}/5)
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Gerencie até 5 números de WhatsApp conectados simultaneamente
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {whatsappAccounts.map((account, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{account.name}</p>
                  <p className="text-sm text-muted-foreground">{account.number}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(account.status)}`} />
                  <Badge variant={account.status === 'connected' ? 'default' : 'secondary'}>
                    {getStatusText(account.status)}
                  </Badge>
                </div>
                
                <div className="flex gap-2">
                  {account.status === 'disconnected' ? (
                    <Button size="sm" className="btn-primary">
                      <QrCode className="w-4 h-4 mr-2" />
                      Conectar
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Recarregar
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Settings */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              Informações da Empresa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Nome da Empresa:</label>
              <Input defaultValue="Minha Empresa Ltda" className="mt-1" />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Website:</label>
              <Input defaultValue="https://minhaempresa.com.br" className="mt-1" />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Telefone Principal:</label>
              <Input defaultValue="(11) 99999-0000" className="mt-1" />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Mensagem de Boas-vindas:</label>
              <Textarea 
                defaultValue="Olá! Bem-vindo ao atendimento da nossa empresa. Como posso ajudar você hoje?"
                className="mt-1 min-h-[80px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Automation Settings */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Configurações de Atendimento
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Resposta Automática</p>
                <p className="text-sm text-muted-foreground">Ativar respostas da IA</p>
              </div>
              <Switch checked={autoResponse} onCheckedChange={setAutoResponse} />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Modo Offline</p>
                <p className="text-sm text-muted-foreground">Manter sessão ativa</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Anti-banimento</p>
                <p className="text-sm text-muted-foreground">Proteção contra bloqueios</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Delay entre mensagens (segundos):</label>
              <Input type="number" defaultValue="3" min="1" max="30" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Limite diário de disparos:</label>
              <Input type="number" defaultValue="1000" min="100" max="5000" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Work Hours */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Horário de Expediente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Hora de Início:</label>
                <Input type="time" defaultValue="08:00" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Hora de Término:</label>
                <Input type="time" defaultValue="18:00" className="mt-1" />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Dias da Semana:</label>
              <div className="grid grid-cols-7 gap-2 mt-2">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dia, index) => (
                  <label key={index} className="flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      defaultChecked={index > 0 && index < 6}
                      className="mr-1"
                    />
                    <span className="text-xs">{dia}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Mensagem Fora do Expediente:</label>
              <Textarea 
                defaultValue="Obrigado pelo contato! Nosso horário de atendimento é de segunda a sexta das 8h às 18h. Retornaremos assim que possível."
                className="mt-1 min-h-[80px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Interface Settings */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              Personalização da Interface
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Modo Escuro</p>
                <p className="text-sm text-muted-foreground">Tema escuro da interface</p>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Notificações</p>
                <p className="text-sm text-muted-foreground">Alertas de novas mensagens</p>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Logo da Empresa:</label>
              <div className="mt-2 p-4 border-2 border-dashed border-border rounded-lg text-center">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Clique para enviar o logo</p>
                <p className="text-xs text-muted-foreground">PNG, JPG até 2MB</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Cor Principal:</label>
              <div className="flex gap-3 mt-2">
                <div className="w-8 h-8 bg-blue-500 rounded cursor-pointer ring-2 ring-blue-500 ring-offset-2" />
                <div className="w-8 h-8 bg-green-500 rounded cursor-pointer" />
                <div className="w-8 h-8 bg-purple-500 rounded cursor-pointer" />
                <div className="w-8 h-8 bg-red-500 rounded cursor-pointer" />
                <div className="w-8 h-8 bg-yellow-500 rounded cursor-pointer" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security & Backup */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Segurança e Backup
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Backup Automático</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Backup Diário:</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Sincronização:</span>
                  <Switch defaultChecked />
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Baixar Backup
              </Button>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Privacidade</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Criptografia:</span>
                  <Badge className="bg-green-100 text-green-800">Ativa</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">LGPD:</span>
                  <Badge className="bg-green-100 text-green-800">Conforme</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Ver Política
              </Button>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Logs e Auditoria</h4>
              <p className="text-sm text-muted-foreground">
                Último backup: Hoje às 03:00
              </p>
              <p className="text-sm text-muted-foreground">
                Total de mensagens: 12.847
              </p>
              <Button variant="outline" className="w-full">
                Ver Relatórios
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}