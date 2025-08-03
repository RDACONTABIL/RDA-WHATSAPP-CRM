import { useState } from "react"
import { 
  LayoutDashboard, 
  Users, 
  Bot, 
  Receipt, 
  Settings, 
  PlayCircle,
  MessageSquare,
  TrendingUp,
  UserCheck,
  Crown
} from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

const mainItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "WhatsApp + GPT", url: "/whatsapp-gpt", icon: MessageSquare },
  { title: "CRM Visual", url: "/crm", icon: TrendingUp },
  { title: "Central de IA", url: "/ai", icon: Bot },
  { title: "Boletos", url: "/boletos", icon: Receipt },
]

const adminItems = [
  { title: "Atendentes", url: "/atendentes", icon: UserCheck },
  { title: "Configurações", url: "/configuracoes", icon: Settings },
  { title: "Tutorial", url: "/tutorial", icon: PlayCircle },
]

export function AppSidebar() {
  const { state } = useSidebar()
  const location = useLocation()
  const currentPath = location.pathname
  const collapsed = state === "collapsed"

  const isActive = (path: string) => currentPath === path || (path === "/" && currentPath === "/")

  const getNavClass = (path: string) => {
    const baseClass = "sidebar-item"
    return isActive(path) ? `${baseClass} sidebar-item-active` : baseClass
  }

  return (
    <Sidebar
      className={collapsed ? "w-16" : "w-72"}
      collapsible="icon"
    >
      <SidebarContent className="bg-gradient-secondary border-r border-border">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-primary-foreground" />
            </div>
            {!collapsed && (
              <div>
                <h1 className="text-lg font-bold text-foreground">RDA WhatsApp</h1>
                <p className="text-sm text-muted-foreground">CRM + IA</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <SidebarGroup className="px-4">
          <SidebarGroupLabel className="text-muted-foreground font-medium">
            {!collapsed && "Principal"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass(item.url)}>
                      <item.icon className="w-5 h-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Admin Navigation */}
        <SidebarGroup className="px-4">
          <SidebarGroupLabel className="text-muted-foreground font-medium">
            {!collapsed && "Administração"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass(item.url)}>
                      <item.icon className="w-5 h-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Status Footer */}
        {!collapsed && (
          <div className="mt-auto p-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>5 WhatsApps conectados</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <MessageSquare className="w-4 h-4" />
              <span>127 conversas ativas</span>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  )
}