"use client"

import type React from "react"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

interface AddBankModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddBankModal({ open, onOpenChange }: AddBankModalProps) {
  const [name, setName] = useState("")
  const [code, setCode] = useState("")
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const createBankMutation = useMutation({
    mutationFn: async (data: { name: string; code: string }) => {
      const response = await fetch("/api/banks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to create bank")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banks"] })
      toast({ title: "Başarılı", description: "Banka başarıyla eklendi" })
      setName("")
      setCode("")
      onOpenChange(false)
    },
    onError: () => {
      toast({ title: "Hata", description: "Banka eklenirken hata oluştu", variant: "destructive" })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !code.trim()) {
      toast({ title: "Hata", description: "Tüm alanları doldurun", variant: "destructive" })
      return
    }
    createBankMutation.mutate({ name: name.trim(), code: code.trim().toUpperCase() })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Yeni Banka Ekle</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Banka Adı</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Türkiye İş Bankası"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="code">Banka Kodu</Label>
            <Input
              id="code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Örn: ISBANK"
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              İptal
            </Button>
            <Button type="submit" disabled={createBankMutation.isPending}>
              {createBankMutation.isPending ? "Ekleniyor..." : "Ekle"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
