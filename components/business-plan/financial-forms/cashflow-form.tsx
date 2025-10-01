"use client"

import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"
import type { FinancialData } from "@/types/business-plan"

interface CashflowFormProps {
  data: FinancialData["cashflow"]
  onChange: (data: FinancialData["cashflow"]) => void
}

const defaultExpenseCategories = [
  "Owner's draw/salary",
  "Employee/Contractor wages",
  "Legal fees",
  "Accounting services",
  "Advertising and promotion",
  "Commercial Rent",
  "Property taxes",
  "Utilities",
  "Electronic Insurance",
  "Bank Charges",
  "Office supplies & postage",
  "Telephone & Internet",
  "Alarm Systems",
  "Subscriptions & Memberships",
  "Training",
  "Other",
]

export function CashflowForm({ data, onChange }: CashflowFormProps) {
  const addExpense = (category?: string) => {
    onChange({
      ...data,
      expenses: [...data.expenses, { category: category || "", amount: 0 }],
    })
  }

  const removeExpense = (index: number) => {
    onChange({
      ...data,
      expenses: data.expenses.filter((_, i) => i !== index),
    })
  }

  const updateExpense = (index: number, field: "category" | "amount", value: string | number) => {
    const updated = [...data.expenses]
    updated[index] = { ...updated[index], [field]: value }
    onChange({ ...data, expenses: updated })
  }

  // Initialize with default categories if empty
  if (data.expenses.length === 0) {
    const initialExpenses = defaultExpenseCategories.map((category) => ({
      category,
      amount: 0,
    }))
    onChange({ ...data, expenses: initialExpenses })
  }

  return (
    <div className="space-y-6">
      {/* Market Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Cashflow Overview</CardTitle>
          <p className="text-sm text-slate-600">
            The numbers you enter in this section will be populated for each month in the cashflow to reflect the month
            by month business expenses.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">
                What is a brief overview of the market? Who are the key competitors? Who is target market?
              </label>
              <Textarea
                value={data.marketOverview}
                onChange={(e) => onChange({ ...data, marketOverview: e.target.value })}
                placeholder="Provide a brief market overview..."
                className="min-h-[100px] mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Expenses */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Monthly Business Expenses</CardTitle>
          <p className="text-sm text-slate-600">
            Enter your estimated monthly expenses for each category. These will be used to calculate your cashflow
            projections.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.expenses.map((expense, index) => (
            <div key={index} className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="text-sm font-medium text-slate-700">Expense Category</label>
                <Input
                  value={expense.category}
                  onChange={(e) => updateExpense(index, "category", e.target.value)}
                  placeholder="Enter expense category"
                />
              </div>
              <div className="w-32">
                <label className="text-sm font-medium text-slate-700">Monthly Amount</label>
                <Input
                  type="number"
                  value={expense.amount}
                  onChange={(e) => updateExpense(index, "amount", Number.parseFloat(e.target.value) || 0)}
                  placeholder="$0.00"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeExpense(index)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}

          <Button onClick={() => addExpense()} variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Custom Expense Category
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
