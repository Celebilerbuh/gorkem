"use client"

import type React from "react"

import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface AddCreditModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddCreditModal({ open, onOpenChange }: AddCreditModalProps) {
  const [formData, setFormData] = useState({
    bankId: "",
    projectId: "",
    amount: "",
    currency: "TRY",
    interestRate: "",
    startDate: "",
    endDate: "",
    status: "active",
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

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects")
      if (!response.ok) throw new Error("Failed to fetch projects")
      return response.json()
    },
  })

  const createCreditMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/credits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to create credit")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["credits"] })
      queryClient.invalidateQueries({ queryKey: ["analytics"] })
      toast({ title: "Başarılı", description: "Kredi başarıyla eklendi" })
      setFormData({
        bankId: "",
        projectId: "",
        amount: "",
        currency: "TRY",
        interestRate: "",
        startDate: "",
        endDate: "",
        status: "active",
      })
      onOpenChange(false)
    },
    onError: () => {
      toast({ title: "Hata", description: "Kredi eklenirken hata oluştu", variant: "destructive" })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.bankId ||
      !formData.projectId ||
      !formData.amount ||
      !formData.interestRate ||
      !formData.startDate ||
      !formData.endDate
    ) {
      toast({ title: "Hata", description: "Tüm alanları doldurun", variant: "destructive" })
      return
    }

    createCreditMutation.mutate({
      ...formData,
      amount: Number.parseFloat(formData.amount),
      interestRate: Number.parseFloat(formData.interestRate),
    })
  }

  const currencies = ["TRY", "USD", "EUR", "GBP"]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Yeni Kredi Ekle</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bankId">Banka</Label>
              <Select
                value={formData.bankId}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, bankId: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Banka seçin" />
                </SelectTrigger>
                <SelectContent>
                  {banks?.map((bank: any) => (
                    <SelectItem key={bank.id} value={bank.id}>
                      {bank.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="projectId">Proje</Label>
              <Select
                value={formData.projectId}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, projectId: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Proje seçin" />
                </SelectTrigger>
                <SelectContent>
                  {projects?.map((project: any) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Kredi Tutarı</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
                placeholder="0.00"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Para Birimi</Label>
              <Select
                value={formData.currency}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, currency: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency} value={currency}>
                      {currency}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="interestRate">Faiz Oranı (%)</Label>
            <Input
              id="interestRate"
              type="number"
              step="0.01"
              value={formData.interestRate}
              onChange={(e) => setFormData((prev) => ({ ...prev, interestRate: e.target.value }))}
              placeholder="0.00"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Başlangıç Tarihi</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Bitiş Tarihi</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              İptal
            </Button>
            <Button type="submit" disabled={createCreditMutation.isPending}>
              {createCreditMutation.isPending ? "Ekleniyor..." : "Ekle"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
