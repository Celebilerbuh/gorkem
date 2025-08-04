import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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

  // Process data for charts
  const lettersByBank = letters?.reduce((acc: any, letter: any) => {
    const bankName = letter.bankName || "Bilinmiyor"
    acc[bankName] = (acc[bankName] || 0) + 1
    return acc
  }, {})

  const lettersByBankData = Object.entries(lettersByBank || {}).map(([name, count]) => ({
    name,
    count,
  }))

  const lettersByStatus = letters?.reduce((acc: any, letter: any) => {
    acc[letter.status] = (acc[letter.status] || 0) + 1
    return acc
  }, {})

  const lettersByStatusData = Object.entries(lettersByStatus || {}).map(([name, value]) => ({
    name: name === "active" ? "Aktif" : "Pasif",
    value,
  }))

  const creditsByBank = credits?.reduce((acc: any, credit: any) => {
    const bankName = credit.bankName || "Bilinmiyor"
    acc[bankName] = (acc[bankName] || 0) + Number.parseFloat(credit.amount || 0)
    return acc
  }, {})

  const creditsByBankData = Object.entries(creditsByBank || {}).map(([name, amount]) => ({
    name,
    amount: Number(amount),
  }))

  // Monthly trend data (mock data for demonstration)
  const monthlyTrend = [
    { month: "Oca", letters: 12, credits: 8 },
    { month: "Şub", letters: 15, credits: 10 },
    { month: "Mar", letters: 18, credits: 12 },
    { month: "Nis", letters: 22, credits: 15 },
    { month: "May", letters: 25, credits: 18 },
    { month: "Haz", letters: 28, credits: 20 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Bankalara Göre Teminat Mektupları</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={lettersByBankData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Teminat Mektubu Durumları</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={lettersByStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {lettersByStatusData.map((entry, index) => (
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
          <CardTitle>Bankalara Göre Kredi Tutarları</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={creditsByBankData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => [`₺${Number(value).toLocaleString()}`, "Tutar"]} />
              <Bar dataKey="amount" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Aylık Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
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
    </div>
  )
}
