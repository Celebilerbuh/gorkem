"use client"

import type React from "react"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ManageBanksModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ManageBanksModal({ open, onOpenChange }: ManageBanksModalProps) {
  const [editingBank, setEditingBank] = useState<any>(null)
  const [formData, setFormData] = useState({ name: "", code: "" })
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: banks, isLoading } = useQuery({
    queryKey: ["banks"],
    queryFn: async () => {
      const response = await fetch("/api/banks")
      if (!response.ok) throw new Error("Failed to fetch banks")
      return response.json()
    },
  })

  const deleteBankMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/banks/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete bank")
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banks"] })
      toast({ title: "Başarılı", description: "Banka başarıyla silindi" })
    },
    onError: () => {
      toast({ title: "Hata", description: "Banka silinirken hata oluştu", variant: "destructive" })
    },
  })

  const updateBankMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await fetch(`/api/banks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to update bank")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banks"] })
      toast({ title: "Başarılı", description: "Banka başarıyla güncellendi" })
      setEditingBank(null)
      setFormData({ name: "", code: "" })
    },
    onError: () => {
      toast({ title: "Hata", description: "Banka güncellenirken hata oluştu", variant: "destructive" })
    },
  })

  const handleEdit = (bank: any) => {
    setEditingBank(bank)
    setFormData({ name: bank.name, code: bank.code })
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.code.trim()) {
      toast({ title: "Hata", description: "Tüm alanları doldurun", variant: "destructive" })
      return
    }
    updateBankMutation.mutate({
      id: editingBank.id,
      data: { name: formData.name.trim(), code: formData.code.trim().toUpperCase() },
    })
  }

  const handleDelete = (id: string) => {
    if (confirm("Bu bankayı silmek istediğinizden emin misiniz?")) {
      deleteBankMutation.mutate(id)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Bankaları Yönet</DialogTitle>
        </DialogHeader>

        {editingBank && (
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-lg">Banka Düzenle</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdate} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Banka Adı</Label>
                    <Input
                      id="edit-name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-code">Banka Kodu</Label>
                    <Input
                      id="edit-code"
                      value={formData.code}
                      onChange={(e) => setFormData((prev) => ({ ...prev, code: e.target.value.toUpperCase() }))}
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setEditingBank(null)}>
                    İptal
                  </Button>
                  <Button type="submit" disabled={updateBankMutation.isPending}>
                    {updateBankMutation.isPending ? "Güncelleniyor..." : "Güncelle"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-4">Yükleniyor...</div>
          ) : (
            <div className="grid gap-4">
              {banks?.map((bank: any) => (
                <Card key={bank.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <h3 className="font-semibold">{bank.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{bank.code}</Badge>
                        <span className="text-sm text-gray-500">
                          {new Date(bank.createdAt).toLocaleDateString("tr-TR")}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(bank)}
                        disabled={editingBank?.id === bank.id}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(bank.id)}
                        disabled={deleteBankMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
