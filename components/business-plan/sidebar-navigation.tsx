"use client"

import { cn } from "@/lib/utils"
import { ChevronDown, ChevronRight } from "lucide-react"
import { useState } from "react"

interface SidebarNavigationProps {
  sections: Array<{ title: string; sections: any[] }>
  activeSection: string | null,
  activeSubSection: string | null
  onSectionChange: (section: string, subSection: string | null) => void
  formData: any
}

export function SidebarNavigation({
  sections,
  activeSection,
  activeSubSection,
  onSectionChange,
  formData,
}: SidebarNavigationProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([activeSection || ""])

  const countTotalFields = (forms: any[], parentValue?: any): number => {
    let count = 0

    forms.forEach((form) => {
      count++ // Count the main field

      // Only count conditional fields that should be visible based on current selection
      if (form.answer && parentValue) {
        const selectedOption = typeof parentValue === "object" ? parentValue.selectedOption : parentValue

        if (selectedOption && form.options?.includes(selectedOption)) {
          form.answer.forEach((answerGroup: any) => {
            if (answerGroup[selectedOption]) {
              const nestedValue = typeof parentValue === "object" ? parentValue[selectedOption] : {}
              count += countTotalFields(answerGroup[selectedOption], nestedValue)
            }
          })
        }
      }
    })

    return count
  }

  const countFilledFields = (forms: any[], sectionData: any, parentPath: string[] = []): number => {
    let count = 0

    forms.forEach((form) => {
      const fieldPath = [...parentPath, form.label]
      const fieldValue = getNestedValue(sectionData, fieldPath)

      const isFieldFilled = () => {
        if (fieldValue === undefined || fieldValue === null || fieldValue === "") return false
        if (Array.isArray(fieldValue) && fieldValue.length === 0) return false
        if (typeof fieldValue === "object" && !fieldValue.selectedOption && Object.keys(fieldValue).length === 0)
          return false
        return true
      }

      if (isFieldFilled()) {
        count++

        // Count filled conditional fields only if they should be visible
        if (form.answer && fieldValue) {
          const selectedOption = typeof fieldValue === "object" ? fieldValue.selectedOption : fieldValue

          if (selectedOption && form.options?.includes(selectedOption)) {
            form.answer.forEach((answerGroup: any) => {
              if (answerGroup[selectedOption]) {
                const nestedData = typeof fieldValue === "object" ? fieldValue[selectedOption] : {}
                count += countFilledFields(answerGroup[selectedOption], nestedData, [...fieldPath, selectedOption])
              }
            })
          }
        }
      }
    })

    return count
  }

  const getNestedValue = (obj: any, path: string[]): any => {
    return path.reduce((current, key) => current?.[key], obj)
  }

  const getSectionProgress = (section: any) => {
    const sectionData = formData[section.title]
    if (!sectionData) return 0

    let totalFields = 0
    let filledFields = 0

    section.sections.forEach((subSection: any) => {
      const forms = subSection.forms || subSection.form || []
      const subSectionData = sectionData[subSection.name] || {}

      totalFields += countTotalFields(forms, subSectionData)
      filledFields += countFilledFields(forms, subSectionData)
    })

    return totalFields > 0 ? Math.min(Math.round((filledFields / totalFields) * 100), 100) : 0
  }

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionTitle) ? prev.filter((s) => s !== sectionTitle) : [...prev, sectionTitle],
    )
  }

  return (
    <div className="w-80 bg-slate-50 border-r border-slate-200 h-screen overflow-y-auto overflow-x-hidden">
      <div className="p-6 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 text-balance">Business Plan Generator</h1>
        <p className="text-sm text-slate-600 mt-1">Create your comprehensive business plan</p>
      </div>

      <nav className="p-4 space-y-2">
        {sections.map((section) => {
          const progress = getSectionProgress(section)
          const isActive = activeSection === section.title
          const isExpanded = expandedSections.includes(section.title)
          const hasSubSections = section.sections.length > 1

          return (
            <div key={section.title}>
              <button
                onClick={() => {
                  if (hasSubSections) {
                    toggleSection(section.title)
                  } else {
                    onSectionChange(section.title, null)
                  }
                }}
                className={cn(
                  "w-full text-left p-4 rounded-lg transition-all duration-200 group",
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200",
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    {hasSubSections &&
                      (isExpanded ? (
                        <ChevronDown className="w-4 h-4 flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 flex-shrink-0" />
                      ))}
                    <span className="font-medium capitalize truncate">{section.title}</span>
                  </div>
                  {progress > 0 && (
                    <div
                      className={cn(
                        "w-12 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ml-2",
                        isActive ? "bg-white text-blue-600" : "bg-green-100 text-green-700",
                      )}
                    >
                      <span className="truncate">{progress}%</span>
                    </div>
                  )}
                </div>

                {progress > 0 && (
                  <div className="mt-2">
                    <div className={cn("w-full h-1.5 rounded-full", isActive ? "bg-blue-500" : "bg-slate-200")}>
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          isActive ? "bg-white" : "bg-green-500",
                        )}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </button>

              {hasSubSections && isExpanded && (
                <div className="ml-4 mt-2 space-y-1">
                  {section.sections.map((subSection: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => onSectionChange(section.title, subSection.name)}
                      className={cn(
                        "w-full text-left p-3 rounded-md transition-all duration-200 text-sm",
                        activeSubSection === subSection.name
                          ? "bg-blue-100 text-blue-800 border border-blue-200"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                      )}
                    >
                      <span className="capitalize truncate block">{subSection.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}
