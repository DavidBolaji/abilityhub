"use client"

import React, { useState, useEffect } from "react"
import type { FormField as FormFieldType } from "@/types/business-plan"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Label } from "../ui/label"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"

interface FormFieldProps {
  field: FormFieldType
  value: any
  onChange: (value: any, nestedPath?: string[], control?: string) => void
  sectionTitle: string
  sectionName: string
  parentPath?: string[]
}

export function FormField({
  field,
  value,
  onChange,
  sectionTitle,
  sectionName,
  parentPath = [],
}: FormFieldProps) {
  const [date, setDate] = useState<Date | undefined>()
  const [hydrated, setHydrated] = useState(false)

  // mark hydration
  useEffect(() => {
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (field.type === "calendar" && value) {
      try {
        const parsedDate = new Date(value)
        if (!isNaN(parsedDate.getTime())) setDate(parsedDate)
      } catch {
        // ignore invalid
      }
    }
  }, [value, field.type])

  const getNestedValue = (obj: any, path: string[]): any => {
    if (obj == null) return undefined
    return path.reduce((cur: any, key: string) => (cur == null ? undefined : cur[key]), obj)
  }

  // Renders nested conditional fields for a selected option.
  const renderConditionalFields = (selectedOption: string, answers: any[]) => {
    const conditionalAnswer = answers.find((a) =>
      Object.prototype.hasOwnProperty.call(a, selectedOption),
    )
    if (!conditionalAnswer) return null

    const conditionalFields: FormFieldType[] = conditionalAnswer[selectedOption] || []

    return (
      <div className="ml-6 mt-4 p-4 bg-slate-50 rounded-lg border-l-4 border-blue-500">
        {conditionalFields.map((conditionalField) => {
          const childAbsolutePath = [
            ...parentPath,
            field.label,
            selectedOption,
            conditionalField.label,
          ]

          const childValue = getNestedValue(value, [selectedOption, conditionalField.label])

          const handleChildChange = (newValue: any, childPath?: string[]) => {
            if (Array.isArray(childPath) && childPath.length > 0) {
              onChange(newValue, childPath)
            } else {
              onChange(newValue, childAbsolutePath)
            }
          }

          const parentPathForChild = [...parentPath, field.label, selectedOption]

          return (
            <div key={conditionalField.label} className="mb-4 last:mb-0">
              <FormField
                field={conditionalField}
                value={childValue ?? ""}
                onChange={handleChildChange}
                sectionTitle={sectionTitle}
                sectionName={sectionName}
                parentPath={parentPathForChild}
              />
            </div>
          )
        })}
      </div>
    )
  }

  // Guard: until hydration, render only SSR-stable markup
  if (!hydrated && field.type === "calendar") {
    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 block">{field.label}</label>
        <Button variant="outline" className="justify-start text-left font-normal w-full">
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? value : "Pick a date"}
        </Button>
      </div>
    )
  }

  // --- Renderers for basic field types ---
  switch (field.type) {
    case "input":
      return (
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">{field.label}</label>
          <Input
            value={value || ""}
            onChange={(e) =>
              onChange(e.target.value, parentPath.length ? [...parentPath, field.label] : [field.label])
            }
            className="w-full"
            placeholder="Enter your answer..."
          />
        </div>
      )

    case "textarea": {
      const count = Number.parseInt(field.no_of_textarea || "1")
      return (
        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-700">{field.label}</label>
          {Array.from({ length: count }).map((_, index) => (
            <div key={`${field.label}-${index}`} className="space-y-2">
              {count > 1 && (
                <label className="text-xs text-slate-500">Goal {index + 1}</label>
              )}
              <Textarea
                value={value?.[index] || ""}
                onChange={(e) => {
                  const newValue = [...(value || [])]
                  newValue[index] = e.target.value
                  onChange(
                    newValue,
                    parentPath.length ? [...parentPath, field.label] : [field.label],
                  )
                }}
                className="min-h-[100px]"
                placeholder={`Enter ${field.label.toLowerCase()} ${index + 1}...`}
              />
            </div>
          ))}
        </div>
      )
    }

    case "radio":
      return (
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-700">{field.label}</label>
          <div className="space-y-2">
            {field.options?.map((option) => {
              const isSelected =
                typeof value === "object" && value !== null
                  ? value.selectedOption === option
                  : value === option

              return (
                <div key={`${field.label}-${option}`} className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name={`${sectionTitle}-${sectionName}-${field.label}-${parentPath.join("-")}`}
                      value={option}
                      checked={isSelected}
                      onChange={(e) => {
                        const newValue = {
                          selectedOption: e.target.value,
                          [e.target.value]: {},
                        }
                        onChange(
                          newValue,
                          parentPath.length ? [...parentPath, field.label] : [field.label],
                        )
                      }}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">{option}</span>
                  </label>

                  {isSelected && field.answer && renderConditionalFields(option, field.answer)}
                </div>
              )
            })}
          </div>
        </div>
      )

    case "checkbox":
      return (
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-700">{field.label}</label>
          <div className="space-y-2">
            {field.options?.map((option) => {
              let isChecked = false

              if (typeof value === "object" && value !== null) {
                const selectedOption = value.selectedOption
                if (
                  selectedOption &&
                  value[selectedOption] &&
                  Array.isArray(value[selectedOption][field.label])
                ) {
                  isChecked = value[selectedOption][field.label].includes(option)
                } else if (Array.isArray(value)) {
                  isChecked = value.includes(option)
                }
              } else if (Array.isArray(value)) {
                isChecked = value.includes(option)
              }

              return (
                <div key={`${field.label}-${option}`} className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => {
                        if (typeof value === "object" && value !== null && value.selectedOption) {
                          const selectedOption = value.selectedOption
                          const currentCheckboxValue =
                            value[selectedOption]?.[field.label] || []

                          let newCheckboxValue
                          if (e.target.checked) {
                            newCheckboxValue = [...currentCheckboxValue, option]
                          } else {
                            newCheckboxValue = currentCheckboxValue.filter(
                              (item: string) => item !== option,
                            )
                          }

                          const absolutePath = [
                            ...parentPath,
                            field.label,
                            selectedOption,
                            field.label,
                          ]
                          onChange(newCheckboxValue, absolutePath)
                        } else {
                          const currentValue = Array.isArray(value) ? value : []
                          if (e.target.checked) {
                            onChange(
                              [...currentValue, option],
                              parentPath.length ? [...parentPath, field.label] : [field.label],
                            )
                          } else {
                            onChange(
                              currentValue.filter((item: string) => item !== option),
                              parentPath.length ? [...parentPath, field.label] : [field.label],
                            )
                          }
                        }
                      }}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">{option}</span>
                  </label>

                  {isChecked && field.answer && renderConditionalFields(option, field.answer)}
                </div>
              )
            })}
          </div>
        </div>
      )

    case "select":
      return (
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">{field.label}</label>
          <select
            value={value || ""}
            onChange={(e) =>
              onChange(e.target.value, parentPath.length ? [...parentPath, field.label] : [field.label])
            }
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select an option...</option>
            {field.options?.map((option) => (
              <option key={`${field.label}-${option}`} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )

    case "calendar":
      return (
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 block">{field.label}</label>
          <Popover>
            <PopoverTrigger>
              <Button
                variant="outline"
                className={cn(
                  "justify-start text-left font-normal w-full",
                  !date && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : value || "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0 z-[9999]">
              <Calendar
                className="w-full"
                mode="single"
                selected={date}
                onSelect={(newDate) => {
                  setDate(newDate)
                  onChange(
                    newDate ? format(newDate, "yyyy-MM-dd") : "",
                    parentPath.length ? [...parentPath, field.label] : [field.label],
                  )
                }}
                captionLayout="dropdown"
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      )

    case "options":
      return (
        <div>
          <Label className="text-base font-semibold">{field.label}</Label>
          <RadioGroup
            value={value || ""}
            onValueChange={(selectedOption) => {
              const conditionalAnswer =
                field.answer?.find((a) => a[selectedOption])

              onChange(
                selectedOption,
                [...parentPath, field.label],
                conditionalAnswer ? undefined : "CLEAR_CHILDREN",
              )
            }}
          >
            {field.options?.map((option) => (
              <div key={`${field.label}-${option}`} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`${field.label}-${option}`} />
                <Label htmlFor={`${field.label}-${option}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>

          {value && renderConditionalFields(value, field.answer || [])}
        </div>
      )

    default:
      return null
  }
}
