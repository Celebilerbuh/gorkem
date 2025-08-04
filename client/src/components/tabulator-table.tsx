"use client"

import { useEffect, useRef } from "react"
import { TabulatorFull as Tabulator } from "tabulator-tables"

interface TabulatorTableProps {
  data: any[]
  columns: any[]
  height?: string
}

export function TabulatorTable({ data, columns, height = "400px" }: TabulatorTableProps) {
  const tableRef = useRef<HTMLDivElement>(null)
  const tabulatorRef = useRef<Tabulator | null>(null)

  useEffect(() => {
    if (tableRef.current) {
      tabulatorRef.current = new Tabulator(tableRef.current, {
        data: data,
        columns: columns,
        layout: "fitColumns",
        responsiveLayout: "hide",
        pagination: "local",
        paginationSize: 10,
        paginationSizeSelector: [5, 10, 20, 50],
        movableColumns: true,
        resizableRows: true,
        height: height,
        locale: "tr",
        langs: {
          tr: {
            pagination: {
              page_size: "Sayfa Boyutu",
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
      })
    }

    return () => {
      if (tabulatorRef.current) {
        tabulatorRef.current.destroy()
      }
    }
  }, [])

  useEffect(() => {
    if (tabulatorRef.current) {
      tabulatorRef.current.setData(data)
    }
  }, [data])

  return <div ref={tableRef} className="w-full" />
}
