"use client"

import type React from "react"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Edit } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ManageBanksModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ManageBanksModal({ open, onOpenChange }: ManageBanksModalProps) {
  const [editingBank, setEditingBank] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    contactInfo: "",
  })

  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: banks } = useQuery({
    queryKey: ["banks"],
    queryFn: async () => {
      const response = await fetch("/api/banks")
      if (!response.ok) throw new Error("Failed to fetch banks")
      return response.json()
    },
  })

  const updateBankMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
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
      toast({
        title: "Başarılı",
        description: "Banka başarıyla güncellendi.",
      })
      setEditingBank(null)
      setFormData({ name: "", code: "", contactInfo: "" })
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Banka güncellenirken bir hata oluştu.",
        variant: "destructive",
      })
    },
  })

  const deleteBankMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/banks/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete bank")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banks"] })
      queryClient.invalidateQueries({ queryKey: ["analytics"] })
      toast({
        title: "Başarılı",
        description: "Banka başarıyla silindi.",
      })
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Banka silinirken bir hata oluştu.",
        variant: "destructive",
      })
    },
  })

  const handleEdit = (bank: any) => {
    setEditingBank(bank)
    setFormData({
      name: bank.name,
      code: bank.code,
      contactInfo: bank.contactInfo || "",
    })
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingBank) {
      updateBankMutation.mutate({ id: editingBank.id, data: formData })
    }
  }

  const handleDelete = (id: number) => {
    if (confirm("Bu bankayı silmek istediğinizden emin misiniz?")) {
      deleteBankMutation.mutate(id)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Banka Yönetimi</DialogTitle>
        </DialogHeader>

        {editingBank && (
          <form onSubmit={handleUpdate} className="space-y-4 mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-semibold">Banka Düzenle</h3>
            <div className="space-y-2">
              <Label htmlFor="edit-name">Banka Adı</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-code">Banka Kodu</Label>
              <Input
                id="edit-code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-contactInfo">İletişim Bilgileri</Label>
              <Textarea
                id="edit-contactInfo"
                value={formData.contactInfo}
                onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                rows={3}
              />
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
        )}

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Mevcut Bankalar</h3>
          {banks?.map((bank: any) => (
            <Card key={bank.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center justify-between">
                  <span>{bank.name}</span>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(bank)}>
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
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Kod: {bank.code}</p>
                {bank.contactInfo && <p className="text-sm text-gray-600 mt-1">{bank.contactInfo}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
