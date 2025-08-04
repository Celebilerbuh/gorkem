"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRightLeft } from "lucide-react"

interface CurrencyConverterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CurrencyConverterModal({ open, onOpenChange }: CurrencyConverterModalProps) {
  const [amount, setAmount] = useState("")
  const [fromCurrency, setFromCurrency] = useState("TRY")
  const [toCurrency, setToCurrency] = useState("USD")
  const [result, setResult] = useState<number | null>(null)

  // Mock exchange rates - in a real app, you'd fetch these from an API
  const exchangeRates: { [key: string]: { [key: string]: number } } = {
    TRY: { USD: 0.037, EUR: 0.034, TRY: 1 },
    USD: { TRY: 27.0, EUR: 0.92, USD: 1 },
    EUR: { TRY: 29.5, USD: 1.09, EUR: 1 },
  }

  const currencies = [
    { code: "TRY", name: "Türk Lirası" },
    { code: "USD", name: "Amerikan Doları" },
    { code: "EUR", name: "Euro" },
  ]

  const handleConvert = () => {
    if (!amount || isNaN(Number.parseFloat(amount))) return

    const rate = exchangeRates[fromCurrency]?.[toCurrency] || 1
    const convertedAmount = Number.parseFloat(amount) * rate
    setResult(convertedAmount)
  }

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setResult(null)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Döviz Çevirici</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Tutar</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Çevrilecek tutarı girin"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 items-end">
            <div className="space-y-2">
              <Label htmlFor="fromCurrency">Kaynak Para Birimi</Label>
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.code} - {currency.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-center">
              <Button type="button" variant="outline" size="sm" onClick={handleSwapCurrencies}>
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
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.code} - {currency.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={handleConvert} className="w-full">
            Çevir
          </Button>

          {result !== null && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Sonuç:</p>
                  <p className="text-2xl font-bold">
                    {result.toLocaleString("tr-TR", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{" "}
                    {toCurrency}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    1 {fromCurrency} = {exchangeRates[fromCurrency]?.[toCurrency]?.toFixed(4)} {toCurrency}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="text-xs text-gray-500 text-center">
            * Kur bilgileri örnek amaçlıdır. Gerçek işlemler için güncel kurları kontrol edin.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
