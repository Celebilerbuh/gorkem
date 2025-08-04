"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, FolderOpen, FileText, CreditCard, BarChart3, ArrowRightLeft, Home } from "lucide-react"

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
    { id: "overview", label: "Genel Bakış", icon: Home },
    { id: "letters", label: "Teminat Mektupları", icon: FileText },
    { id: "credits", label: "Krediler", icon: CreditCard },
    { id: "analytics", label: "Analitik", icon: BarChart3 },
  ]

  return (
    <div className="w-80 bg-white shadow-lg border-r border-gray-200 overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-800">Teminat Takip</h1>
        <p className="text-sm text-gray-500 mt-1">Kredi ve Teminat Yönetimi</p>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="h-4 w-4 mr-3" />
                {item.label}
              </Button>
            )
          })}
        </div>
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-200">
        <h3 className="font-medium text-gray-700 mb-3">Hızlı İşlemler</h3>
        <div className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" onClick={onManageBanks}>
            <Building2 className="h-4 w-4 mr-2" />
            Bankaları Yönet
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start bg-transparent"
            onClick={onManageProjects}
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            Projeleri Yönet
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start bg-transparent"
            onClick={onCurrencyConverter}
          >
            <ArrowRightLeft className="h-4 w-4 mr-2" />
            Kur Çevirici
          </Button>
        </div>
      </div>

      {/* System Info */}
      <div className="p-4 border-t border-gray-200 mt-auto">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Sistem Durumu</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Durum</span>
              <Badge variant="default" className="bg-green-100 text-green-800">
                Aktif
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
