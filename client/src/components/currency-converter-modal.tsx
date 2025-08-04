"use client"

import type React from "react"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRightLeft } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CurrencyConverterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function CurrencyConverterModal({ open, onOpenChange }: CurrencyConverterModalProps) {
  const [amount, setAmount] = useState("")
  const [fromCurrency, setFromCurrency] = useState("TRY")
  const [toCurrency, setToCurrency] = useState("USD")
  const [result, setResult] = useState<number | null>(null)
  const [newRate, setNewRate] = useState({ from: "USD", to: "TRY", rate: "" })

  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: exchangeRates } = useQuery({
    queryKey: ["exchange-rates"],
    queryFn: async () => {
      const response = await fetch("/api/exchange-rates")
      if (!response.ok) throw new Error("Failed to fetch exchange rates")
      return response.json()
    },
  })

  const createRateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/exchange-rates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromCurrency: data.from,
          toCurrency: data.to,
          rate: Number.parseFloat(data.rate),
          date: new Date().toISOString().split("T")[0],
        }),
      })
      if (!response.ok) throw new Error("Failed to create exchange rate")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exchange-rates"] })
      toast({ title: "Başarılı", description: "Kur oranı başarıyla eklendi" })
      setNewRate({ from: "USD", to: "TRY", rate: "" })
    },
    onError: () => {
      toast({ title: "Hata", description: "Kur oranı eklenirken hata oluştu", variant: "destructive" })
    },
  })

  const currencies = ["TRY", "USD", "EUR", "GBP"]

  const handleConvert = () => {
    if (!amount || !exchangeRates) return

    const rate = exchangeRates.find((r: any) => r.fromCurrency === fromCurrency && r.toCurrency === toCurrency)

    if (rate) {
      setResult(Number.parseFloat(amount) * Number.parseFloat(rate.rate))
    } else {
      // Try reverse conversion
      const reverseRate = exchangeRates.find((r: any) => r.fromCurrency === toCurrency && r.toCurrency === fromCurrency)
      if (reverseRate) {
        setResult(Number.parseFloat(amount) / Number.parseFloat(reverseRate.rate))
      } else {
        toast({ title: "Hata", description: "Bu para birimleri için kur oranı bulunamadı", variant: "destructive" })
      }
    }
  }

  const handleAddRate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRate.rate) {
      toast({ title: "Hata", description: "Kur oranını girin", variant: "destructive" })
      return
    }
    createRateMutation.mutate(newRate)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Kur Çevirici</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Currency Converter */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Para Birimi Çevirici</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Miktar</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fromCurrency">Kaynak Para Birimi</Label>
                  <Select value={fromCurrency} onValueChange={setFromCurrency}>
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

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const temp = fromCurrency
                    setFromCurrency(toCurrency)
                    setToCurrency(temp)
                  }}
                >
                  <ArrowRightLeft className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="toCurrency">Hedef Para Birimi</Label>
                <Select value={toCurrency} onValueChange={setToCurrency}>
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

              <Button onClick={handleConvert} className="w-full">
                Çevir
              </Button>

              {result !== null && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-center text-lg font-semibold">
                    {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Add Exchange Rate */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Yeni Kur Oranı Ekle</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddRate} className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newRateFrom">Kaynak</Label>
                    <Select
                      value={newRate.from}
                      onValueChange={(value) => setNewRate((prev) => ({ ...prev, from: value }))}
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
                  <div className="space-y-2">
                    <Label htmlFor="newRateTo">Hedef</Label>
                    <Select
                      value={newRate.to}
                      onValueChange={(value) => setNewRate((prev) => ({ ...prev, to: value }))}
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
                  <div className="space-y-2">
                    <Label htmlFor="newRateValue">Oran</Label>
                    <Input
                      id="newRateValue"
                      type="number"
                      step="0.000001"
                      value={newRate.rate}
                      onChange={(e) => setNewRate((prev) => ({ ...prev, rate: e.target.value }))}
                      placeholder="0.000000"
                      required
                    />
                  </div>
                </div>
                <Button type="submit" disabled={createRateMutation.isPending}>
                  {createRateMutation.isPending ? "Ekleniyor..." : "Kur Oranı Ekle"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Current Exchange Rates */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mevcut Kur Oranları</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {exchangeRates?.map((rate: any) => (
                  <div key={rate.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>
                      {rate.fromCurrency} → {rate.toCurrency}
                    </span>
                    <span className="font-semibold">{Number.parseFloat(rate.rate).toFixed(6)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
