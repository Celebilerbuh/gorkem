import { Link } from "wouter"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">404 - Sayfa Bulunamadı</CardTitle>
          <CardDescription>Aradığınız sayfa mevcut değil veya taşınmış olabilir.</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Link href="/">
            <Button>Ana Sayfaya Dön</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
