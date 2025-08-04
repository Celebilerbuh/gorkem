"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LayoutDashboard, FileText, CreditCard, BarChart3, Building2, FolderOpen, Calculator } from "lucide-react"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  onManageBanks: () => void
  onManageProjects: () => void
  onCurrencyConverter: () => void
}

export function Sidebar({
  activeTab,
  setActiveTab,
  onManageBanks,
  onManageProjects,
  onCurrencyConverter,
}: SidebarProps) {
  const menuItems = [
    {
      id: "overview",
      label: "Genel Bakış",
      icon: LayoutDashboard,
    },
    {
      id: "letters",
      label: "Teminat Mektupları",
      icon: FileText,
    },
    {
      id: "credits",
      label: "Krediler",
      icon: CreditCard,
    },
    {
      id: "analytics",
      label: "Analitik",
      icon: BarChart3,
    },
  ]

  const managementItems = [
    {
      id: "banks",
      label: "Banka Yönetimi",
      icon: Building2,
      onClick: onManageBanks,
    },
    {
      id: "projects",
      label: "Proje Yönetimi",
      icon: FolderOpen,
      onClick: onManageProjects,
    },
    {
      id: "converter",
      label: "Döviz Çevirici",
      icon: Calculator,
      onClick: onCurrencyConverter,
    },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Menü</h2>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  activeTab === item.id && "bg-blue-50 text-blue-700 hover:bg-blue-100",
                )}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            )
          })}
        </div>

        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Yönetim</h3>
          <div className="space-y-2">
            {managementItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className="w-full justify-start text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  onClick={item.onClick}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Button>
              )
            })}
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
