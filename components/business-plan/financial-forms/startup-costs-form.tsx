"use client"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"
import type { FinancialData } from "@/types/business-plan"

interface StartupCostsFormProps {
  data: FinancialData["startupCosts"]
  onChange: (data: FinancialData["startupCosts"]) => void
}

export function StartupCostsForm({ data, onChange }: StartupCostsFormProps) {
  const addPastPurchase = () => {
    onChange({
      ...data,
      pastPurchases: [...data.pastPurchases, { name: "", cost: 0 }],
    })
  }

  const removePastPurchase = (index: number) => {
    onChange({
      ...data,
      pastPurchases: data.pastPurchases.filter((_, i) => i !== index),
    })
  }

  const updatePastPurchase = (index: number, field: "name" | "cost", value: string | number) => {
    const updated = [...data.pastPurchases]
    updated[index] = { ...updated[index], [field]: value }
    onChange({ ...data, pastPurchases: updated })
  }

  const addExpense = () => {
    onChange({
      ...data,
      expenses: [...data.expenses, { category: "", cost: 0, ownerContributed: 0 }],
    })
  }

  const removeExpense = (index: number) => {
    onChange({
      ...data,
      expenses: data.expenses.filter((_, i) => i !== index),
    })
  }

  const updateExpense = (index: number, field: string, value: string | number) => {
    const updated = [...data.expenses]
    updated[index] = { ...updated[index], [field]: value }
    onChange({ ...data, expenses: updated })
  }

  return (
    <div className="space-y-6">
      {/* Past Purchases Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Past Purchases</CardTitle>
          <p className="text-sm text-slate-600">
            List only the business items you have already bought for your business.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.pastPurchases.map((purchase, index) => (
            <div key={index} className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="text-sm font-medium text-slate-700">Name</label>
                <Input
                  value={purchase.name}
                  onChange={(e) => updatePastPurchase(index, "name", e.target.value)}
                  placeholder="Item name"
                />
              </div>
              <div className="w-32">
                <label className="text-sm font-medium text-slate-700">Cost</label>
                <Input
                  type="number"
                  value={purchase.cost}
                  onChange={(e) => updatePastPurchase(index, "cost", Number.parseFloat(e.target.value) || 0)}
                  placeholder="$0.00"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removePastPurchase(index)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          <Button onClick={addPastPurchase} variant="outline" className="w-full bg-transparent">
            <Plus className="w-4 h-4 mr-2" />
            Add Past Purchase
          </Button>
        </CardContent>
      </Card>

      {/* Start-up Cost Sheet */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Start-up Cost Sheet</CardTitle>
          <p className="text-sm text-slate-600">
            Please be aware we have implemented changes to this section, reducing the complexity and allowing your owner
            contributions.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Owner Contributed</label>
              <Input
                type="number"
                value={data.startupCostSheet.ownerContributed}
                onChange={(e) =>
                  onChange({
                    ...data,
                    startupCostSheet: {
                      ...data.startupCostSheet,
                      ownerContributed: Number.parseFloat(e.target.value) || 0,
                    },
                  })
                }
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Loan A (Entrepreneur Canada)</label>
              <Input
                type="number"
                value={data.startupCostSheet.loan}
                onChange={(e) =>
                  onChange({
                    ...data,
                    startupCostSheet: {
                      ...data.startupCostSheet,
                      loan: Number.parseFloat(e.target.value) || 0,
                    },
                  })
                }
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Business Development Bank of Canada - BDC</label>
              <Input
                type="number"
                value={data.startupCostSheet.businessDevelopmentBank}
                onChange={(e) =>
                  onChange({
                    ...data,
                    startupCostSheet: {
                      ...data.startupCostSheet,
                      businessDevelopmentBank: Number.parseFloat(e.target.value) || 0,
                    },
                  })
                }
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Aboriginal Financial Institution Loan</label>
              <Input
                type="number"
                value={data.startupCostSheet.aboriginalFinancialInstitution}
                onChange={(e) =>
                  onChange({
                    ...data,
                    startupCostSheet: {
                      ...data.startupCostSheet,
                      aboriginalFinancialInstitution: Number.parseFloat(e.target.value) || 0,
                    },
                  })
                }
                placeholder="$0.00"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Grant</label>
              <Input
                type="number"
                value={data.startupCostSheet.grant}
                onChange={(e) =>
                  onChange({
                    ...data,
                    startupCostSheet: {
                      ...data.startupCostSheet,
                      grant: Number.parseFloat(e.target.value) || 0,
                    },
                  })
                }
                placeholder="$0.00"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Expenses */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Detailed Start-up Expenses</CardTitle>
          <p className="text-sm text-slate-600">
            Indicate what you need to buy to start your business and how you will fund these purchases.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.expenses.map((expense, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-end">
              <div>
                <label className="text-sm font-medium text-slate-700">Category</label>
                <Input
                  value={expense.category}
                  onChange={(e) => updateExpense(index, "category", e.target.value)}
                  placeholder="Equipment, Inventory, etc."
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Cost of Item</label>
                <Input
                  type="number"
                  value={expense.cost}
                  onChange={(e) => updateExpense(index, "cost", Number.parseFloat(e.target.value) || 0)}
                  placeholder="$0.00"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Owner Contributed</label>
                <Input
                  type="number"
                  value={expense.ownerContributed}
                  onChange={(e) => updateExpense(index, "ownerContributed", Number.parseFloat(e.target.value) || 0)}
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
          <Button onClick={addExpense} variant="outline" className="w-full bg-transparent">
            <Plus className="w-4 h-4 mr-2" />
            Add Expense Category
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
