"use client"

import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { FinancialData } from "@/types/business-plan"

interface SalesForecastFormProps {
  data: FinancialData["salesForecast"]
  onChange: (data: FinancialData["salesForecast"]) => void
}

export function SalesForecastForm({ data, onChange }: SalesForecastFormProps) {
  const updateYearOneSales = (monthIndex: number, sales: number) => {
    const updated = [...data.yearOne.salesPerMonth]
    updated[monthIndex] = {
      ...updated[monthIndex],
      sales,
      total: sales * data.yearOne.averageSale,
    }
    onChange({
      ...data,
      yearOne: { ...data.yearOne, salesPerMonth: updated },
    })
  }

  const updateYearTwoSales = (monthIndex: number, sales: number) => {
    const updated = [...data.yearTwo.salesPerMonth]
    updated[monthIndex] = {
      ...updated[monthIndex],
      sales,
      total: sales * data.yearTwo.averageSale,
    }
    onChange({
      ...data,
      yearTwo: { ...data.yearTwo, salesPerMonth: updated },
    })
  }

  return (
    <div className="space-y-6">
      {/* Sales Forecast Assumptions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Sales Forecast Assumptions</CardTitle>
          <p className="text-sm text-slate-600">What overall assumptions are you making for your products/services?</p>
        </CardHeader>
        <CardContent>
          <Textarea
            value={data.assumptions}
            onChange={(e) => onChange({ ...data, assumptions: e.target.value })}
            placeholder="List your assumptions that your sales forecast will be built on. For example: No sales in first month; focus on networking and getting the word out in the neighbourhood."
            className="min-h-[120px]"
          />
        </CardContent>
      </Card>

      {/* Year One Sales Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Year One Sales Forecast</CardTitle>
          <p className="text-sm text-slate-600">What is the average amount of a sale? Enter as a dollar amount.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="w-48">
            <label className="text-sm font-medium text-slate-700">Average Sale Amount</label>
            <Input
              type="number"
              value={data.yearOne.averageSale}
              onChange={(e) =>
                onChange({
                  ...data,
                  yearOne: { ...data.yearOne, averageSale: Number.parseFloat(e.target.value) || 0 },
                })
              }
              placeholder="$0.00"
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">
              Please indicate the number of sales you expect to close EACH month for the first full twelve months of
              business.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {data.yearOne.salesPerMonth.map((month, index) => (
                <div key={index} className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">{month.month}</label>
                  <div className="space-y-1">
                    <Input
                      type="number"
                      value={month.sales}
                      onChange={(e) => updateYearOneSales(index, Number.parseInt(e.target.value) || 0)}
                      placeholder="# of Sales"
                      className="text-center"
                    />
                    <div className="text-xs text-slate-500 text-center">
                      Total: ${(month.sales * data.yearOne.averageSale).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Year Two Sales Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Year Two Sales Forecast</CardTitle>
          <p className="text-sm text-slate-600">
            What do you estimate will be the average amount of a sale in your second year?
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="w-48">
            <label className="text-sm font-medium text-slate-700">Average Sale Amount</label>
            <Input
              type="number"
              value={data.yearTwo.averageSale}
              onChange={(e) =>
                onChange({
                  ...data,
                  yearTwo: { ...data.yearTwo, averageSale: Number.parseFloat(e.target.value) || 0 },
                })
              }
              placeholder="$0.00"
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">
              Please indicate the number of sales you expect to close EACH month for the second full twelve months of
              business (year two).
            </p>
            <div className="grid grid-cols-3 gap-4">
              {data.yearTwo.salesPerMonth.map((month, index) => (
                <div key={index} className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">{month.month}</label>
                  <div className="space-y-1">
                    <Input
                      type="number"
                      value={month.sales}
                      onChange={(e) => updateYearTwoSales(index, Number.parseInt(e.target.value) || 0)}
                      placeholder="# of Sales"
                      className="text-center"
                    />
                    <div className="text-xs text-slate-500 text-center">
                      Total: ${(month.sales * data.yearTwo.averageSale).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
