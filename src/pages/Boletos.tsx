import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { 
  Receipt, 
  Plus,
  Calendar as CalendarIcon,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Download,
  Eye,
  Edit
} from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

export default function Boletos() {
  const [selectedDate, setSelectedDate] = useState<Date>()

  const boletos = [
    {
      id: '001',
      cliente: 'Maria Silva',
      phone: '(11) 99999-1234',
      valor: 'R$ 2.500,00',
      vencimento: '2024-01-15',
      status: 'enviado',
      observacoes: 'Pagamento referente ao mês de janeiro'
    },
    {
      id: '002',
      cliente: 'João Santos',
      phone: '(11) 99999-5678',
      valor: 'R$ 1.800,00',
      vencimento: '2024-01-20',
      status: 'agendado',
      observacoes: 'Renovação do contrato anual'
    },
    {
      id: '003',
      cliente: 'Ana Costa',
      phone: '(11) 99999-9012',
      valor: 'R$ 950,00',
      vencimento: '2024-01-10',
      status: 'vencido',
      observacoes: 'Cobrança em atraso - 2ª via'
    },
    {
      id: '004',
      cliente: 'Pedro Lima',
      phone: '(11) 99999-3456',
      valor: 'R$ 3.200,00',
      vencimento: '2024-01-25',
      status: 'pago',
      observacoes: 'Pagamento antecipado com desconto'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'enviado':
        return <Badge className="bg-blue-100 text-blue-800">Enviado</Badge>
      case 'agendado':
        return <Badge className="bg-yellow-100 text-yellow-800">Agendado</Badge>
      case 'vencido':
        return <Badge className="bg-red-100 text-red-800">Vencido</Badge>
      case 'pago':
        return <Badge className="bg-green-100 text-green-800">Pago</Badge>
      default:
        return <Badge variant="secondary">Pendente</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'enviado':
        return <Send className="w-4 h-4 text-blue-500" />
      case 'agendado':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'vencido':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'pago':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return <FileText className="w-4 h-4 text-gray-500" />
    }
  }

  const stats = [
    { title: 'Total Enviados', value: '127', icon: Send, color: 'text-blue-500' },
    { title: 'Pagos no Prazo', value: '89', icon: CheckCircle, color: 'text-green-500' },
    { title: 'Em Atraso', value: '23', icon: AlertCircle, color: 'text-red-500' },
    { title: 'Agendados', value: '45', icon: Clock, color: 'text-yellow-500' }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sistema de Boletos</h1>
          <p className="text-muted-foreground">Envio automático via WhatsApp com agendamento</p>
        </div>
        <Button className="btn-gradient">
          <Plus className="w-4 h-4 mr-2" />
          Novo Boleto
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="card-primary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create New Boleto */}
        <Card className="card-primary lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-primary" />
              Gerar Novo Boleto
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Nome do Cliente:</label>
              <Input placeholder="Digite o nome completo" className="mt-1" />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Telefone:</label>
              <Input placeholder="(11) 99999-9999" className="mt-1" />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Valor:</label>
              <Input placeholder="R$ 0,00" className="mt-1" />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Data de Vencimento:</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal mt-1"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP", { locale: ptBR }) : "Selecionar data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Observações:</label>
              <Textarea 
                placeholder="Informações adicionais sobre o boleto..."
                className="mt-1 min-h-[80px]"
              />
            </div>
            
            <div className="space-y-2">
              <Button className="w-full btn-primary">
                <Receipt className="w-4 h-4 mr-2" />
                Gerar e Enviar
              </Button>
              <Button variant="outline" className="w-full">
                <Clock className="w-4 h-4 mr-2" />
                Agendar Envio
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Boletos List */}
        <Card className="card-primary lg:col-span-2">
          <CardHeader>
            <CardTitle>Boletos Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {boletos.map((boleto) => (
                <div key={boleto.id} className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    {getStatusIcon(boleto.status)}
                    <div>
                      <p className="font-medium text-foreground">{boleto.cliente}</p>
                      <p className="text-sm text-muted-foreground">{boleto.phone}</p>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="font-bold text-foreground">{boleto.valor}</p>
                    <p className="text-sm text-muted-foreground">Venc: {boleto.vencimento}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {getStatusBadge(boleto.status)}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Automation Settings */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle>Configurações de Automação</CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure o envio automático e lembretes
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Envio Automático</h4>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Dias antes do vencimento:</label>
                <Input type="number" defaultValue="5" className="w-20" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Hora do envio:</label>
                <Input type="time" defaultValue="09:00" />
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Lembretes</h4>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">1º Lembrete (dias):</label>
                <Input type="number" defaultValue="3" className="w-20" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">2º Lembrete (dias):</label>
                <Input type="number" defaultValue="1" className="w-20" />
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Cobrança</h4>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Após vencimento (dias):</label>
                <Input type="number" defaultValue="7" className="w-20" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Frequência:</label>
                <Input defaultValue="Semanal" />
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Mensagens</h4>
              <Button variant="outline" className="w-full">
                Personalizar Textos
              </Button>
              <Button variant="outline" className="w-full">
                Testar Envio
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}