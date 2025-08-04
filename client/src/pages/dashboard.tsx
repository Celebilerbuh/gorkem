"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Plus, Building2, FileText, CreditCard, TrendingUp } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { TabulatorTable } from "@/components/tabulator-table"
import { AddBankModal } from "@/components/add-bank-modal"
import { AddProjectModal } from "@/components/add-project-modal"
import { AddLetterModal } from "@/components/add-letter-modal"
import { AddCreditModal } from "@/components/add-credit-modal"
import { ManageBanksModal } from "@/components/manage-banks-modal"
import { ManageProjectsModal } from "@/components/manage-projects-modal"
import { CurrencyConverterModal } from "@/components/currency-converter-modal"
import { Charts } from "@/components/charts"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showAddBank, setShowAddBank] = useState(false)
  const [showAddProject, setShowAddProject] = useState(false)
  const [showAddLetter, setShowAddLetter] = useState(false)
  const [showAddCredit, setShowAddCredit] = useState(false)
  const [showManageBanks, setShowManageBanks] = useState(false)
  const [showManageProjects, setShowManageProjects] = useState(false)
  const [showCurrencyConverter, setShowCurrencyConverter] = useState(false)

  const { data: analytics } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const response = await fetch("/api/analytics")
      if (!response.ok) throw new Error("Failed to fetch analytics")
      return response.json()
    },
  })

  const { data: letters } = useQuery({
    queryKey: ["letters"],
    queryFn: async () => {
      const response = await fetch("/api/letters")
      if (!response.ok) throw new Error("Failed to fetch letters")
      return response.json()
    },
  })

  const { data: credits } = useQuery({
    queryKey: ["credits"],
    queryFn: async () => {
      const response = await fetch("/api/credits")
      if (!response.ok) throw new Error("Failed to fetch credits")
      return response.json()
    },
  })

  const { data: banks } = useQuery({
    queryKey: ["banks"],
    queryFn: async () => {
      const response = await fetch("/api/banks")
      if (!response.ok) throw new Error("Failed to fetch banks")
      return response.json()
    },
  })

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects")
      if (!response.ok) throw new Error("Failed to fetch projects")
      return response.json()
    },
  })

  const letterColumns = [
    { title: "Mektup No", field: "letterNumber", width: 150 },
    { title: "Banka", field: "bankName", width: 150 },
    { title: "Proje", field: "projectName", width: 150 },
    { title: "Tutar", field: "amount", width: 120, formatter: "money", formatterParams: { precision: 2 } },
    { title: "Para Birimi", field: "currency", width: 100 },
    { title: "Düzenleme Tarihi", field: "issueDate", width: 130 },
    { title: "Vade Tarihi", field: "expiryDate", width: 130 },
    { title: "Tür", field: "type", width: 120 },
    {
      title: "Durum",
      field: "status",
      width: 100,
      formatter: (cell: any) => {
        const value = cell.getValue()
        const color = value === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        return `<span class="px-2 py-1 rounded-full text-xs ${color}">${value === "active" ? "Aktif" : "Pasif"}</span>`
      },
    },
  ]

  const creditColumns = [
    { title: "Banka", field: "bankName", width: 150 },
    { title: "Proje", field: "projectName", width: 150 },
    { title: "Tutar", field: "amount", width: 120, formatter: "money", formatterParams: { precision: 2 } },
    { title: "Para Birimi", field: "currency", width: 100 },
    { title: "Faiz Oranı (%)", field: "interestRate", width: 120 },
    { title: "Başlangıç Tarihi", field: "startDate", width: 130 },
    { title: "Bitiş Tarihi", field: "endDate", width: 130 },
    {
      title: "Durum",
      field: "status",
      width: 100,
      formatter: (cell: any) => {
        const value = cell.getValue()
        const color = value === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        return `<span class="px-2 py-1 rounded-full text-xs ${color}">${value === "active" ? "Aktif" : "Pasif"}</span>`
      },
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onManageBanks={() => setShowManageBanks(true)}
        onManageProjects={() => setShowManageProjects(true)}
        onCurrencyConverter={() => setShowCurrencyConverter(true)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Teminat Mektubu Takip Sistemi</h1>
              <p className="text-gray-600">Kredi ve teminat mektuplarını yönetin</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setShowAddBank(true)} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Banka Ekle
              </Button>
              <Button onClick={() => setShowAddProject(true)} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Proje Ekle
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Genel Bakış</TabsTrigger>
              <TabsTrigger value="letters">Teminat Mektupları</TabsTrigger>
              <TabsTrigger value="credits">Krediler</TabsTrigger>
              <TabsTrigger value="analytics">Analitik</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Toplam Teminat Mektubu</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics?.totalLetters || 0}</div>
                    <p className="text-xs text-muted-foreground">
                      Toplam tutar: ₺{analytics?.totalLetterAmount?.toLocaleString() || 0}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Toplam Kredi</CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics?.totalCredits || 0}</div>
                    <p className="text-xs text-muted-foreground">
                      Toplam tutar: ₺{analytics?.totalCreditAmount?.toLocaleString() || 0}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Toplam Banka</CardTitle>
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics?.totalBanks || 0}</div>
                    <p className="text-xs text-muted-foreground">Aktif bankalar</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Toplam Proje</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics?.totalProjects || 0}</div>
                    <p className="text-xs text-muted-foreground">Aktif projeler</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Son Teminat Mektupları</CardTitle>
                    <CardDescription>En son eklenen teminat mektupları</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {letters?.slice(0, 5).map((letter: any) => (
                        <div key={letter.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{letter.letterNumber}</p>
                            <p className="text-sm text-gray-600">
                              {letter.bankName} - {letter.projectName}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">₺{letter.amount?.toLocaleString()}</p>
                            <Badge variant={letter.status === "active" ? "default" : "secondary"}>
                              {letter.status === "active" ? "Aktif" : "Pasif"}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Son Krediler</CardTitle>
                    <CardDescription>En son eklenen krediler</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {credits?.slice(0, 5).map((credit: any) => (
                        <div key={credit.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{credit.bankName}</p>
                            <p className="text-sm text-gray-600">{credit.projectName}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">₺{credit.amount?.toLocaleString()}</p>
                            <p className="text-sm text-gray-600">%{credit.interestRate} faiz</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="letters" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Teminat Mektupları</h2>
                  <p className="text-gray-600">Tüm teminat mektuplarını görüntüleyin ve yönetin</p>
                </div>
                <Button onClick={() => setShowAddLetter(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Teminat Mektubu Ekle
                </Button>
              </div>

              <Card>
                <CardContent className="p-0">
                  <TabulatorTable data={letters || []} columns={letterColumns} height="600px" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="credits" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Krediler</h2>
                  <p className="text-gray-600">Tüm kredileri görüntüleyin ve yönetin</p>
                </div>
                <Button onClick={() => setShowAddCredit(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Kredi Ekle
                </Button>
              </div>

              <Card>
                <CardContent className="p-0">
                  <TabulatorTable data={credits || []} columns={creditColumns} height="600px" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Analitik</h2>
                <p className="text-gray-600">Detaylı raporlar ve grafikler</p>
              </div>

              <Charts />
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <AddBankModal open={showAddBank} onOpenChange={setShowAddBank} />
      <AddProjectModal open={showAddProject} onOpenChange={setShowAddProject} />
      <AddLetterModal open={showAddLetter} onOpenChange={setShowAddLetter} />
      <AddCreditModal open={showAddCredit} onOpenChange={setShowAddCredit} />
      <ManageBanksModal open={showManageBanks} onOpenChange={setShowManageBanks} />
      <ManageProjectsModal open={showManageProjects} onOpenChange={setShowManageProjects} />
      <CurrencyConverterModal open={showCurrencyConverter} onOpenChange={setShowCurrencyConverter} />
    </div>
  )
}
