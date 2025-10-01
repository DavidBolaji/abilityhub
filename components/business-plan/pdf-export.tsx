"use client"

import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"
import type { FormData, FinancialData } from "@/types/business-plan"
import { jsPDF } from "jspdf"

interface PDFExportProps {
  formData: FormData
  financialData: FinancialData
}

export function PDFExport({ formData, financialData }: PDFExportProps) {
  const generatePDF = () => {
    const doc = new jsPDF({
      unit: "pt",
      format: "a4"
    })

    const pageHeight = doc.internal.pageSize.height
    const pageWidth = doc.internal.pageSize.width
    const margin = 40
    const maxWidth = pageWidth - 2 * margin
    let y = margin

    // helper: check for page break
    const checkPage = (extra = 20) => {
      if (y + extra > pageHeight - margin) {
        doc.addPage()
        y = margin
      }
    }

    // helper: draw section title with background
    const addSectionTitle = (title: string) => {
      checkPage(30)
      doc.setFillColor(239, 246, 255) // light blue
      doc.rect(margin - 5, y - 12, maxWidth + 10, 20, "F")
      doc.setFont("helvetica", "bold")
      doc.setFontSize(14)
      doc.setTextColor(30, 64, 175) // dark blue
      doc.text(title.toUpperCase(), margin, y)
      y += 25
      doc.setTextColor(0, 0, 0)
    }

    // helper: add subsection
    const addSubsection = (title: string) => {
      checkPage(20)
      doc.setFont("helvetica", "bold")
      doc.setFontSize(12)
      doc.setTextColor(55, 65, 81) // gray
      doc.text(title, margin, y)
      y += 18
      doc.setTextColor(0, 0, 0)
    }

    // helper: format field value properly
    const formatValue = (value: any): string => {
      if (value == null) return "Not specified"

      // Case 1: Object with selectedOption
      if (typeof value === "object" && !Array.isArray(value)) {
        if ("selectedOption" in value) {
          return value.selectedOption
        }
        // recursive check (nested objects)
        const nested = Object.values(value)
          .map(v => formatValue(v))
          .filter(v => v && v !== "Not specified")
        return nested.join(", ") || "Not specified"
      }

      // Case 2: Array
      if (Array.isArray(value)) {
        return value.map(v => formatValue(v)).join(", ")
      }

      // Case 3: Primitive
      return String(value)
    }

    // helper: add field/value
    const addField = (label: string, value: any) => {
      checkPage(20)
      doc.setFont("helvetica", "bold")
      doc.setFontSize(10)
      doc.setTextColor(55, 65, 81)
      doc.text(`${label}:`, margin, y)
      y += 14
      doc.setFont("helvetica", "normal")
      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)

      const displayValue = formatValue(value)
      const lines = doc.splitTextToSize(displayValue, maxWidth)
      lines.forEach((line: string) => {
        checkPage(14)
        doc.text(line, margin + 10, y)
        y += 12
      })
      y += 6
    }

    // ===== Title Bar =====
    doc.setFillColor(37, 99, 235) // deep blue
    doc.rect(0, 0, pageWidth, 50, "F")
    doc.setTextColor(255, 255, 255)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(22)
    doc.text("Business Plan", margin, 30)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, margin, 45)

    y = 70
    doc.setTextColor(0, 0, 0)

    // ===== FORM DATA =====
    Object.entries(formData).forEach(([sectionTitle, sectionData]) => {
      addSectionTitle(sectionTitle)

      Object.entries(sectionData).forEach(([subsectionName, subsectionData]) => {
        addSubsection(subsectionName)

        Object.entries(subsectionData).forEach(([fieldLabel, fieldValue]) => {
          if (fieldLabel === "competitors" && Array.isArray(fieldValue)) {
            fieldValue.forEach((competitor: any, index: number) => {
              addSubsection(`Competitor ${index + 1}`)
              addField("Company Name", competitor.companyName || "Not specified")
              addField("Strengths", competitor.strengths || "Not specified")
              addField("Weaknesses", competitor.weaknesses || "Not specified")
              addField("Opportunities", competitor.opportunities || "Not specified")
              addField("Threats", competitor.threats || "Not specified")
            })
          } else {
            addField(fieldLabel, fieldValue)
          }
        })
      })
    })

    // ===== FINANCIALS =====
    addSectionTitle("Financial Projections")

    addSubsection("Start-up Costs Summary")
    addField("Owner Contributed", `$${financialData.startupCosts.startupCostSheet.ownerContributed.toLocaleString()}`)
    addField("Loan", `$${financialData.startupCosts.startupCostSheet.loan.toLocaleString()}`)
    addField("BDC", `$${financialData.startupCosts.startupCostSheet.businessDevelopmentBank.toLocaleString()}`)
    addField(
      "Aboriginal Financial Institution",
      `$${financialData.startupCosts.startupCostSheet.aboriginalFinancialInstitution.toLocaleString()}`
    )
    addField("Grant", `$${financialData.startupCosts.startupCostSheet.grant.toLocaleString()}`)

    addSubsection("Sales Forecast")
    addField("Year One Average Sale", `$${financialData.salesForecast.yearOne.averageSale.toLocaleString()}`)
    addField("Year Two Average Sale", `$${financialData.salesForecast.yearTwo.averageSale.toLocaleString()}`)

    // Sales forecast table
    checkPage(40)
    const colX = [margin, margin + 100, margin + 200, margin + 300, margin + 400]
    const headers = ["Month", "Year 1 Sales", "Year 1 Revenue", "Year 2 Sales", "Year 2 Revenue"]

    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(0, 0, 0)
    headers.forEach((h, i) => doc.text(h, colX[i], y))
    y += 16
    doc.setFont("helvetica", "normal")

    financialData.salesForecast.yearOne.salesPerMonth.forEach((month, index) => {
      checkPage(20)
      const year2 = financialData.salesForecast.yearTwo.salesPerMonth[index] || { sales: 0, total: 0 }
      doc.text(month.month, colX[0], y)
      doc.text(String(month.sales), colX[1], y)
      doc.text(`$${month.total.toLocaleString()}`, colX[2], y)
      doc.text(String(year2.sales), colX[3], y)
      doc.text(`$${year2.total.toLocaleString()}`, colX[4], y)
      y += 14
    })

    // Save PDF
    doc.save("business-plan.pdf")
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={generatePDF}
        size="lg"
        className="bg-green-600 hover:bg-green-700 text-white shadow-lg"
      >
        <FileText className="w-5 h-5 mr-2" />
        Export PDF
        <Download className="w-4 h-4 ml-2" />
      </Button>
    </div>
  )
}
