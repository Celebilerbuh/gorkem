"use client"

import { useEffect, useRef } from "react"
import { TabulatorFull as Tabulator } from "tabulator-tables"
import type { GuaranteeLetterWithRelations, CreditWithRelations } from "@shared/schema"
import { useCurrency } from "@/hooks/use-currency"
import "tabulator-tables/dist/css/tabulator.min.css"

interface TabulatorTableProps {
  data: GuaranteeLetterWithRelations[] | CreditWithRelations[]
  columns: any[]
  height?: string
  pagination?: boolean
  paginationSize?: number
}

export default function TabulatorTable({
  data,
  columns,
  height = "400px",
  pagination = true,
  paginationSize = 25,
}: TabulatorTableProps) {
  const tableRef = useRef<HTMLDivElement>(null)
  const tabulatorRef = useRef<Tabulator | null>(null)
  const { formatCurrency } = useCurrency()

  useEffect(() => {
    if (!tableRef.current) return

    const convertCurrency = (amount: number, fromCurrency: string) => {
      if (fromCurrency === columns.find((col: any) => col.field === "currency")?.title) return amount
      const amountInTRY =
        amount / (columns.find((col: any) => col.field === "currency")?.exchangeRates[fromCurrency] || 1)
      return (
        amountInTRY *
        (columns.find((col: any) => col.field === "currency")?.exchangeRates[
          columns.find((col: any) => col.field === "currency")?.title
        ] || 1)
      )
    }

    if (tabulatorRef.current) {
      tabulatorRef.current.destroy()
    }

    tabulatorRef.current = new Tabulator(tableRef.current, {
      data: data,
      columns: columns,
      layout: "fitDataStretch",
      responsiveLayout: "hide",
      pagination: pagination ? "local" : false,
      paginationSize: paginationSize,
      paginationSizeSelector: [10, 25, 50, 100],
      movableColumns: true,
      resizableRows: true,
      tooltips: true,
      printAsHtml: true,
      printStyled: true,
      downloadConfig: {
        columnGroups: false,
        rowGroups: false,
        columnCalcs: false,
      },
      downloadRowRange: "all",
      langs: {
        tr: {
          pagination: {
            first: "İlk",
            first_title: "İlk Sayfa",
            last: "Son",
            last_title: "Son Sayfa",
            prev: "Önceki",
            prev_title: "Önceki Sayfa",
            next: "Sonraki",
            next_title: "Sonraki Sayfa",
          },
        },
      },
      locale: "tr",
      height: height,
    })

    return () => {
      if (tabulatorRef.current) {
        tabulatorRef.current.destroy()
        tabulatorRef.current = null
      }
    }
  }, [data, columns, height, pagination, paginationSize])

  return (
    <div className="w-full">
      <div ref={tableRef} className="tabulator-table"></div>
    </div>
  )
}
