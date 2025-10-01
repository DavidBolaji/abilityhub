"use client"

import { useState, useEffect, useCallback } from "react"
import type { FormData, FinancialData } from "@/types/business-plan"
import { v4 as uuidv4 } from "uuid"

const defaultFormData: FormData = {}
const defaultFinancialData: FinancialData = {
  startupCosts: {
    pastPurchases: [],
    startupCostSheet: {
      ownerContributed: 0,
      loan: 0,
      businessDevelopmentBank: 0,
      aboriginalFinancialInstitution: 0,
      grant: 0,
    },
    expenses: [],
  },
  salesForecast: {
    assumptions: "",
    yearOne: {
      averageSale: 0,
      salesPerMonth: Array.from({ length: 12 }, (_, i) => ({
        month: `Month ${i + 1}`,
        sales: 0,
        total: 0,
      })),
    },
    yearTwo: {
      averageSale: 0,
      salesPerMonth: Array.from({ length: 12 }, (_, i) => ({
        month: `Month ${i + 1}`,
        sales: 0,
        total: 0,
      })),
    },
  },
  cashflow: {
    marketOverview: "",
    expenses: [],
  },
}


export function useBusinessPlan(userId?: string) {
  const [formData, setFormData] = useState<FormData>(defaultFormData)
  const [financialData, setFinancialData] = useState<FinancialData>(defaultFinancialData)

  // 🔹 Load data (localStorage + DB) after client mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // const savedFormData = localStorage.getItem("businessPlanFormData")
        // const savedFinancialData = localStorage.getItem("businessPlanFinancialData")

        let localForm =  {}
        let localFinance =  null

        if (userId) {
          try {
            const res = await fetch(`/api/business-plan?userId=${userId}`)
            if (res.ok) {
              const dbData = await res.json()
              // Merge DB + Local → Local wins
              localForm = { ...dbData.formData }
              localFinance = dbData.financialData || localFinance
            }
          } catch (err) {
            console.error("Failed to fetch from DB:", err)
          }
        }

        setFormData(localForm)
        setFinancialData(
          localFinance || {
            startupCosts: {
              pastPurchases: [],
              startupCostSheet: {
                ownerContributed: 0,
                loan: 0,
                businessDevelopmentBank: 0,
                aboriginalFinancialInstitution: 0,
                grant: 0,
              },
              expenses: [],
            },
            salesForecast: {
              assumptions: "",
              yearOne: {
                averageSale: 0,
                salesPerMonth: Array.from({ length: 12 }, (_, i) => ({
                  month: `Month ${i + 1}`,
                  sales: 0,
                  total: 0,
                })),
              },
              yearTwo: {
                averageSale: 0,
                salesPerMonth: Array.from({ length: 12 }, (_, i) => ({
                  month: `Month ${i + 1}`,
                  sales: 0,
                  total: 0,
                })),
              },
            },
            cashflow: {
              marketOverview: "",
              expenses: [],
            },
          }
        )
      } catch (err) {
        console.error("Load data error:", err)
      }
    }

    loadData()
  }, [userId])

  // 🔹 Always sync to localStorage
  useEffect(() => {
    if (formData) {
      localStorage.setItem("businessPlanFormData", JSON.stringify(formData))
    }
  }, [formData])

  useEffect(() => {
    if (financialData) {
      localStorage.setItem("businessPlanFinancialData", JSON.stringify(financialData))
    }
  }, [financialData])

  // 🔹 Save to DB
  const saveToDB = useCallback(async () => {
    if (!userId || !formData || !financialData) return
    try {
      await fetch("/api/business-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, formData, financialData }),
      })
    } catch (err) {
      console.error("Failed to save to DB:", err)
    }
  }, [userId, formData, financialData])

  // 🔹 Update helpers
  const updateFormData = (
    sectionTitle: string,
    sectionName: string,
    fieldLabel: string,
    value: any,
    nestedPath?: string[]
  ) => {
    setFormData((prev) => {
      if (!prev) return prev
      const updated = JSON.parse(JSON.stringify(prev))

      if (!updated[sectionTitle]) updated[sectionTitle] = {}
      if (!updated[sectionTitle][sectionName]) updated[sectionTitle][sectionName] = {}

      const sectionObj = updated[sectionTitle][sectionName]

      if (nestedPath && nestedPath.length > 0) {
        let ref: any = sectionObj
        for (let i = 0; i < nestedPath.length; i++) {
          const key = nestedPath[i]
          if (i === nestedPath.length - 1) {
            ref[key] = value
          } else {
            if (ref[key] == null || typeof ref[key] !== "object") {
              const existing = ref[key]
              ref[key] = {}
              if (existing !== undefined) {
                ref[key].selectedOption = existing
              }
            }
            ref = ref[key]
          }
        }
        updated[sectionTitle][sectionName] = sectionObj
      } else {
        updated[sectionTitle][sectionName][fieldLabel] = value
      }

      return updated
    })
  }

  // Stable competitor factory
  const createEmptyCompetitor = () => ({
    id: uuidv4(),
    companyName: "",
    strengths: "",
    weaknesses: "",
    opportunities: "",
    threats: "",
  })

  const addCompetitor = (sectionTitle: string, sectionName: string) => {
    setFormData((prev) => {
      if (!prev) return prev
      const updated = JSON.parse(JSON.stringify(prev))

      if (!updated[sectionTitle]) updated[sectionTitle] = {}
      if (!updated[sectionTitle][sectionName]) updated[sectionTitle][sectionName] = {}
      const competitors = updated[sectionTitle][sectionName].competitors || []

      const last = competitors[competitors.length - 1]
      const lastIsEmpty =
        last && Object.values(last).every((v: any) => v === "" || v === undefined)

      if (!lastIsEmpty) {
        const newCompetitor = createEmptyCompetitor()
        updated[sectionTitle][sectionName].competitors = [...competitors, newCompetitor]
      }

      return updated
    })
  }

  const removeCompetitor = (sectionTitle: string, sectionName: string, competitorId: string) => {
    setFormData((prev) => {
      if (!prev) return prev
      const updated = JSON.parse(JSON.stringify(prev))
      const competitors = updated[sectionTitle]?.[sectionName]?.competitors || []
      updated[sectionTitle][sectionName].competitors = competitors.filter(
        (c: any) => c.id !== competitorId
      )
      return updated
    })
  }

  const updateCompetitor = (
    sectionTitle: string,
    sectionName: string,
    competitorId: string,
    field: string,
    value: string
  ) => {
    setFormData((prev) => {
      if (!prev) return prev
      const updated = JSON.parse(JSON.stringify(prev))
      const competitors = updated[sectionTitle]?.[sectionName]?.competitors
      if (competitors) {
        const idx = competitors.findIndex((c: any) => c.id === competitorId)
        if (idx !== -1) {
          updated[sectionTitle][sectionName].competitors[idx][field] = value
        }
      }
      return updated
    })
  }

  const updateFinancialData = (section: keyof FinancialData, data: any) => {
    setFinancialData((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        [section]: { ...prev[section], ...data },
      }
    })
  }

  return {
    formData,
    financialData,
    updateFormData,
    updateFinancialData,
    addCompetitor,
    removeCompetitor,
    updateCompetitor,
    saveToDB,
  }
}
