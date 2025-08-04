import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

export function Charts() {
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

  // Bank distribution data
  const bankData =
    banks?.map((bank: any) => {
      const bankLetters = letters?.filter((letter: any) => letter.bankName === bank.name) || []
      const bankCredits = credits?.filter((credit: any) => credit.bankName === bank.name) || []

      return {
        name: bank.name,
        letters: bankLetters.length,
        credits: bankCredits.length,
        letterAmount: bankLetters.reduce(
          (sum: number, letter: any) => sum + (Number.parseFloat(letter.amount) || 0),
          0,
        ),
        creditAmount: bankCredits.reduce(
          (sum: number, credit: any) => sum + (Number.parseFloat(credit.amount) || 0),
          0,
        ),
      }
    }) || []

  // Currency distribution
  const currencyData = letters?.reduce((acc: any, letter: any) => {
    const currency = letter.currency || "TRY"
    if (!acc[currency]) {
      acc[currency] = { name: currency, value: 0, count: 0 }
    }
    acc[currency].value += Number.parseFloat(letter.amount) || 0
    acc[currency].count += 1
    return acc
  }, {})

  const currencyChartData = Object.values(currencyData || {})

  // Monthly trend data (mock data for demonstration)
  const monthlyData = [
    { month: "Ocak", letters: 12, credits: 8 },
    { month: "Şubat", letters: 15, credits: 10 },
    { month: "Mart", letters: 18, credits: 12 },
    { month: "Nisan", letters: 22, credits: 15 },
    { month: "Mayıs", letters: 25, credits: 18 },
    { month: "Haziran", letters: 28, credits: 20 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Bankalara Göre Dağılım</CardTitle>
          <CardDescription>Teminat mektubu ve kredi sayıları</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bankData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="letters" fill="#8884d8" name="Teminat Mektupları" />
              <Bar dataKey="credits" fill="#82ca9d" name="Krediler" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Para Birimi Dağılımı</CardTitle>
          <CardDescription>Teminat mektuplarının para birimi bazında dağılımı</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={currencyChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {currencyChartData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Aylık Trend</CardTitle>
          <CardDescription>Aylık teminat mektubu ve kredi trendi</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="letters" stroke="#8884d8" name="Teminat Mektupları" />
              <Line type="monotone" dataKey="credits" stroke="#82ca9d" name="Krediler" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Banka Tutarları</CardTitle>
          <CardDescription>Bankalara göre toplam tutarlar (TRY)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bankData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => value.toLocaleString("tr-TR")} />
              <Bar dataKey="letterAmount" fill="#ff7300" name="Teminat Mektubu Tutarı" />
              <Bar dataKey="creditAmount" fill="#387908" name="Kredi Tutarı" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
