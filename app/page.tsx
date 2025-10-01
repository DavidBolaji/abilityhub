"use client"

import { useState } from "react"
import { SidebarNavigation } from "@/components/business-plan/sidebar-navigation"
import { FormField } from "@/components/business-plan/form-field"
import { CompetitorForm } from "@/components/business-plan/competitor-form"
import { StartupCostsForm } from "@/components/business-plan/financial-forms/startup-costs-form"
import { SalesForecastForm } from "@/components/business-plan/financial-forms/sales-forecast-form"
import { CashflowForm } from "@/components/business-plan/financial-forms/cashflow-form"
import { PDFExport } from "@/components/business-plan/pdf-export"
import { useBusinessPlan } from "@/hooks/use-business-plan"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Lightbulb, LogOut, Menu, Save } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuthContext } from "@/providers/auth"
import { toast } from "sonner"


const businessPlanSections = [
  {
    title: "founder profile",
    sections: [
      {
        name: "founder profile",
        form: [
          {
            label: "What is the name of your town, city, community",
            type: "input",
          },
          {
            label: "Are you indigeneous",
            type: "radio",
            options: ["Yes", "No"],
            answer: [
              {
                Yes: [
                  {
                    label: "What is your Indigenous background?",
                    type: "radio",
                    options: ["First Nation", "Métis", "Inuit"],
                    answer: [
                      {
                        "First Nation": [
                          {
                            label: "If you know which First Nation you are a member of, please specify.",
                            type: "input",
                          },
                          {
                            label: "Are you:",
                            type: "radio",
                            options: ["Status", "Non Status"],
                          },
                          {
                            label: "Are you located on-reserve or off-reserve?",
                            type: "radio",
                            options: ["On-reserve", "Off-reserve"],
                          },
                          {
                            label: "Will this business be operating on-reserve or off-reserve?",
                            type: "radio",
                            options: ["On-reserve", "Off-reserve"],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                No: [
                  {
                    label:
                      "People living in Canada come from many different ethno-cultural backgrounds or countries. To ensure that we are as inclusive as possible in our offering, please tell us how you would identify based on the following categories, drawn in part from the Canadian census. Please note this is not meant to be an exhaustive list. Select up to two answers",
                    type: "checkbox",
                    options: [
                      "Arab",
                      "Black (African, Afro-Caribbean, West Indian, South American, etc.) ",
                      "Chinese",
                      "Filipino",
                      "Latin American",
                      "Japanese",
                      "Korean",
                      "South Asian (East Indian, Pakistani, Sri Lankan, etc.)",
                      "Southeast Asian (Vietnamese, Cambodian, Laotian, Thai, etc.)",
                      "West Asian (Iranian, Afghan, etc.)",
                      "White (Anglo-European, etc.)",
                      "Other - PLEASE SPECIFY",
                      "Prefer not to say",
                    ],
                    answer: [
                      {
                        "Other - PLEASE SPECIFY": [
                          {
                            label: "Please specify",
                            type: "input",
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            label: "When were you born",
            type: "calendar",
          },
          {
            label: "What other documents will you be adding to your business plan",
            type: "checkbox",
            options: [
              "Checklist",
              "Business Licenses",
              "Location & zoning by-laws",
              "Health Inspection",
              "Intellectual proprety (i.e., patents, trademarks and copyright)",
              "Operating licenses (i.e., child care centres, gas stations, etc.)",
              "Industry specific licenses (i.e., dentistry, alternative health care, etc.)",
              "Import/export",
              "Registering employees",
              "Contract agreements (partnerships, indespendent contractors, etc.)",
              "Not sure",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Executive Summary",
    sections: [
      {
        name: "Company profile",
        form: [
          {
            label: "What is the key offering and who is the person(s) behind the business?",
            type: "textarea",
          },
        ],
        button: [
          {
            example: "shows job card carousel with example profile for company in different fields",
          },
        ],
      },
      {
        name: "Market Research Summary",
        form: [
          {
            label: "What is a brief overview of the market? Who are the key competitors? Who is target market? ",
            type: "textarea",
          },
        ],
        button: [
          {
            example: "shows card carousel with example of market research templates in different fields",
          },
        ],
      },
      {
        name: "Marketing Summary",
        form: [
          {
            label: "What is a brief overview of the market? Who are the key competitors? Who is target market?",
            type: "textarea",
          },
          {
            label:
              "What are the basic necessities you will need to get off the ground and how will you create a great customer experience?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Finance Summary",
        form: [
          {
            label:
              "How much money do you need to start? Where will you get the money? How much sales do you plan on generating in the first year and second year? What will the expenses be?",
            type: "textarea",
          },
        ],
      },
    ],
  },
  {
    title: "Company Profile",
    sections: [
      {
        name: "Business overview",
        form: [
          {
            label: "What is your company name?",
            type: "input",
          },
          {
            label: "What is the status of your company as of today?",
            type: "radio",
            options: [
              "I have an idea or concept",
              "I will launch my business within two months",
              "I am looking to expand my business",
              "I am looking to purchase an existing business",
            ],
            answer: [
              {
                "I will launch my business within two months": [
                  {
                    label: "Date Established/Planned Date of Establishment",
                    type: "calendar",
                  },
                ],
              },
              {
                "I am looking to expand my business": [
                  {
                    label: "Date Established/Planned Date of Establishment",
                    type: "calendar",
                  },
                ],
              },
            ],
          },
          {
            label: "Briefly describe what your company is all about?",
            type: "textarea",
          },
          {
            label: "Does this business operate on a full-time, part-time or seasonal basis?",
            type: "radio",
            options: ["Full-Time", "Part-Time", "Seasonal"],
          },
          {
            label: "What is the key benefit to the customer?",
            type: "textarea",
          },
          {
            label: "Are you offering a product or service?",
            type: "radio",
            options: ["product business", "service business", "both product & service business"],
          },
          {
            label: "Briefly describe the products and services you are offering.",
            type: "textarea",
          },
        ],
      },
      {
        name: "Company History",
        form: [
          {
            label: "What have you done up until now on your business (idea)?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Management",
        form: [
          {
            label: "What location will you run your business from?",
            type: "radio",
            options: ["Home based business", "Store front", "Manufacturing warehouse", "Office building"],
          },
          {
            label: "How many owners does this company have?",
            type: "input",
          },
          {
            label: "Will you have any advisors?",
            type: "radio",
            options: ["Yes", "No"],
          },
          {
            label: "Who are the owners in the business and the people who will run the business day-to-day?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Location",
        form: [
          {
            label: "What location will you run your business from?",
            type: "radio",
            options: ["Home based business", "Store front", "Manufacturing warehouse", "Office building"],
            answer: [
              {
                "Store front": [
                  {
                    label: "What is the location address?",
                    type: "input",
                  },
                  {
                    label: "Why does this make sense?",
                    type: "textarea",
                  },
                ],
              },
              {
                "Manufacturing warehouse": [
                  {
                    label: "What is the location address?",
                    type: "input",
                  },
                  {
                    label: "Why does this make sense?",
                    type: "textarea",
                  },
                ],
              },
              {
                "Office building": [
                  {
                    label: "What is the location address?",
                    type: "input",
                  },
                  {
                    label: "Why does this make sense?",
                    type: "textarea",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "Legal structure",
        form: [
          {
            label: "What is your company structure?",
            type: "radio",
            options: ["sole proprietorship", "partnership", "corporation", "haven't decided"],
          },
          {
            label: "Why did you pick this company structure?",
            type: "textarea",
          },
          {
            label: "Will you need to protect your intellectual property?",
            type: "radio",
            options: ["patent", "trademarks", "copyright", "not ar this time"],
          },
        ],
      },
      {
        name: "Vision & Mission",
        form: [
          {
            label: "How do you see your business 5-10 years from now?",
            type: "textarea",
          },
          {
            label: "What is your daily mission?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Professional Advisors",
        form: [
          {
            label: "Who are the people who you will rely upon to give you expert advice?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Goals & Objectives",
        form: [
          {
            label: "What are the business milestones that you want to set?",
            type: "textarea",
          },
        ],
      },
    ],
  },
  {
    title: "Market Research",
    sections: [
      {
        name: "Industry profile & Outlook",
        form: [
          {
            label: "What industry are you in?",
            type: "select",
            options: [
              "Agriculture/Livestock",
              "Bakery",
              "Computer/Software Applications",
              "Construction/Skilled Trades",
              "Distillery/Brewery",
              "Education/ChildCare/Child Enrichment",
              "Fashion/Clothing Design",
              "Fishing",
              "Food and Beverage",
              "Forestry",
              "Health and Wellness",
              "Hospitality/ Tourism",
              "Manufacturing",
              "Real Estate",
              "Publishing/Printing",
              "Retail",
              "Service",
              "Wholesalers",
              "Other",
              "Non-profit",
              "Social Purpose Business",
              "Food Production & Manufacturing",
            ],
          },
          {
            label: "Describe the industry you are in.",
            type: "textarea",
          },
          {
            label: "How does the industry work?",
            type: "textarea",
          },
          {
            label: "What has been the history of the industry in the past to where it is today?",
            type: "textarea",
          },
          {
            label: "What are the predictions for the future?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Local Market",
        form: [
          {
            label: "What immediate market will you serve?",
            type: "textarea",
          },
          {
            label: "Provide some more detail about your target market in this geographic radius",
            type: "textarea",
          },
        ],
      },
      {
        name: "Key Competitors/ SWOT Analysis",
        form: [
          {
            label: "Your Company: ",
            type: "input",
          },
          {
            label: "Strengths",
            type: "textarea",
          },
          {
            label: "Weaknesses:",
            type: "textarea",
          },
          {
            label: "Opportunities:",
            type: "textarea",
          },
          {
            label: "Threats:",
            type: "textarea",
          },
        ],
      },
      {
        name: "Target Market",
        form: [
          {
            label: "Who is your company focused on selling to?",
            type: "radio",
            options: ["Consumers (B2C)", "Other Businesses (B2B)"],
          },
          {
            label: "Who is your best customer? / Create a target market profile your your business",
            type: "textarea",
          },
        ],
      },
      {
        name: "Keys to success",
        form: [
          {
            label: "What are the keys to success for your business in marketing?",
            type: "textarea",
          },
          {
            label: "What are the keys to success for your business in the area of operations?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Customer Survey Summary",
        form: [
          {
            label: "Have you completed a customer survey?",
            type: "radio",
            options: ["Yes", "No"],
            answer: [
              {
                Yes: [
                  {
                    label: "What have you learned from your customer survey to move your business forward?",
                    type: "textarea",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Sales & Marketing",
    sections: [
      {
        name: "Pricing Strategy",
        form: [
          {
            label:
              "What do your key competitors charge for the same or similar services/products? What will you charge in comparison?",
            type: "textarea",
          },
          {
            label: "List some of your prices in comparison to that of your competition.",
            type: "textarea",
          },
          {
            label: "Why will you charge the prices you have outlined?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Marketing Strategy",
        form: [
          {
            label: "What are the 3 most effective methods to reach your best customers (target market)?",
            type: "textarea",
          },
          {
            label:
              "What are the top 3-5 marketing activities (based on your Marketing Strategy) and the detailed implementation plan for each? ",
            type: "textarea",
          },
          {
            label: "What are the top 3 marketing goals have you set for the company in the next year or two?",
            no_of_textarea: "3",
            type: "textarea",
          },
        ],
      },
      {
        name: "Positioning Statement",
        form: [
          {
            label: "How do you want your product/service to be perceived?",
            type: "textarea",
          },
        ],
      },
      {
        name: "The Sales Process",
        form: [
          {
            label: "What is the typical sales cycle from initial client contact to making a sale? ",
            type: "textarea",
          },
          {
            label: "What is the timeline for your sales cycle?",
            type: "select",
            options: [
              "<24 hours",
              "24 - 48 hours",
              "48 hrs - 1 week",
              "1 - 2 weeks",
              "2-4 weeks",
              "1-2 months",
              "2-4 months",
              "4-6months",
              "> 6 months",
            ],
          },
        ],
      },
      {
        name: "The Strategic Partnership",
        form: [
          {
            label: "Have you partnered with any businesses that will refer customers to your company?",
            type: "radio",
            options: ["Yes", "No"],
          },
          {
            label: "Describe these partners",
            type: "textarea",
          },
        ],
      },
    ],
  },
  {
    title: "Legal Issues",
    sections: [
      {
        name: "Legal Issues",
        form: [
          {
            label:
              "Consider which legal & regulatory items such as licenses and contracts need to be addressed. Select any items from the list that will apply to your business. ",
            type: "checkbox",
            options: [
              "Business licenses",
              "Location & zoning by-laws",
              "Health inspection",
              "Intellectual property (i.e. patents, trademarks and copyright)",
              "Operating licenses (i.e. child care centres, gas stations, etc.)",
              "Industry specific licenses (i.e. dentistry, alternative health care etc.)",
              "Import/export",
              "Registering employees",
              "Contract agreements (partnerships, independent contractors etc.)",
              "Not sure",
            ],
          },
          {
            label: "Provide a brief explanation of how you will obtain these or any barriers you foresee.",
            type: "textarea",
          },
        ],
      },
      {
        name: "Insurance Issues",
        form: [
          {
            label: "Do you plan on purchasing any insurance? If so what type?",
            type: "checkbox",
            options: [
              "insurance for owners, partners and key employees",
              "insurance for business property and earnings",
              "liability insurance",
              "accounts receivable insurance",
            ],
          },
        ],
      },
      {
        name: "Human Resources",
        form: [
          {
            label: "Will you be hiring staff",
            type: "radio",
            options: ["Yes", "No"],
            answer: [
              {
                Yes: [
                  {
                    label: "How many full-time staff are you looking to hire?",
                    type: "radio",
                    options: ["0", "1-10", "greater than 10"],
                  },
                  {
                    label: "How many part-time staff are you looking to hire?",
                    type: "radio",
                    options: ["0", "1-10", "greater than 10"],
                  },
                  {
                    label: "For each staff member indicated above, list their title and role.",
                    type: "textarea",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "Process/Production",
        form: [
          {
            label: "What will your hours of operation be?",
            type: "textarea",
          },
          {
            label: "Who are your key suppliers?",
            type: "textarea",
          },
        ],
      },
      {
        name: "Risk Assessment",
        form: [
          {
            label:
              "What are the potential risks associated with marketing and how do you plan on mitigating those risks?",
            type: "textarea",
          },
          {
            label: "What are the potential risks in operations and how do you plan on mitigating those risks?",
            type: "textarea",
          },
          {
            label: "At what point would you need to close down your business?",
            type: "textarea",
          },
        ],
      },
    ],
  },
  {
    title: "Financials",
    sections: [
      {
        name: "Start-up costs & Break even",
      },
      {
        name: "Sales Forcast",
      },
      {
        name: "Cashflow",
      },
    ],
  },
]

export default function BusinessPlanGenerator() {
  const { user, logout } = useAuthContext()
  const [activeSection, setActiveSection] = useState(businessPlanSections[0].title)
  const [activeSubSection, setActiveSubSection] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const {
    formData,
    financialData,
    updateFormData,
    updateFinancialData,
    addCompetitor,
    removeCompetitor,
    updateCompetitor,
    saveToDB
  } = useBusinessPlan(user?.userId)

  const handleSectionChange = (section: string, subSection: string | null) => {
    setActiveSection(section)
    setActiveSubSection(subSection)
    setIsMobileSidebarOpen(false)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await saveToDB()
      toast.success('Progress Saved', {
        description: "Your business plan has been saved successfully.",
        duration: 3000,
        position: "top-right"
      })
    } catch (error) {
      toast.error('Save Failed', {
        description: "There was an error saving your progress. Please try again.",
        duration: 3000,
        position: "top-right"
      })
    } finally {
      setIsSaving(false)
    }
  }

  const getAllSubsections = () => {
    const allSubsections: Array<{ section: string; subsection: string }> = []
    businessPlanSections.forEach((section) => {
      section.sections.forEach((subsection) => {
        allSubsections.push({
          section: section.title,
          subsection: subsection.name,
        })
      })
    })
    return allSubsections
  }

  const getCurrentIndex = () => {
    const allSubsections = getAllSubsections()
    // Get the current section to find its first subsection if activeSubSection is not set
    const section = businessPlanSections.find((s) => s.title === activeSection)
    const currentSubsectionName = activeSubSection || section?.sections[0]?.name

    return allSubsections.findIndex(
      (item) => item.section === activeSection && item.subsection === currentSubsectionName,
    )
  }

  const handleNext = () => {
    const allSubsections = getAllSubsections()
    const currentIndex = getCurrentIndex()
    if (currentIndex < allSubsections.length - 1) {
      const next = allSubsections[currentIndex + 1]
      handleSectionChange(next.section, next.subsection)
    }
  }

  const handlePrevious = () => {
    const allSubsections = getAllSubsections()
    const currentIndex = getCurrentIndex()
    if (currentIndex > 0) {
      const previous = allSubsections[currentIndex - 1]
      handleSectionChange(previous.section, previous.subsection)
    }
  }

  const isFirstSubsection = getCurrentIndex() === 0
  const isLastSubsection = getCurrentIndex() === getAllSubsections().length - 1

  const currentSection = businessPlanSections.find((section) => section.title === activeSection)
  const currentSubSection = activeSubSection
    ? currentSection?.sections.find((s) => s.name === activeSubSection)
    : currentSection?.sections[0]

  const renderFinancialSection = (sectionName: string) => {
    switch (sectionName) {
      case "Start-up costs & Break even":
        return (
          <StartupCostsForm
            data={financialData.startupCosts}
            onChange={(data) => updateFinancialData("startupCosts", data)}
          />
        )
      case "Sales Forcast":
        return (
          <SalesForecastForm
            data={financialData.salesForecast}
            onChange={(data) => updateFinancialData("salesForecast", data)}
          />
        )
      case "Cashflow":
        return <CashflowForm data={financialData.cashflow} onChange={(data) => updateFinancialData("cashflow", data)} />
      default:
        return null
    }
  }

  const renderRegularSection = (section: any) => {
    const forms = section.form || []

    return (
      <div className="space-y-6">
        {forms.map((field: any, index: number) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <FormField
                field={field}
                value={formData![activeSection]?.[section.name]?.[field.label] || ""}
                onChange={(value, nestedPath) =>
                  updateFormData(activeSection, section.name, field.label, value, nestedPath)
                }
                sectionTitle={activeSection}
                sectionName={section.name}
              />
            </CardContent>
          </Card>
        ))}

        {activeSection === "Market Research" && section.name === "Key Competitors/ SWOT Analysis" && (
          <Card>
            <CardContent className="pt-6">
              <CompetitorForm
                competitors={formData[activeSection]?.[section.name]?.competitors || []}
                onAddCompetitor={() => addCompetitor(activeSection, section.name)}
                onRemoveCompetitor={(id) => removeCompetitor(activeSection, section.name, id)}
                onUpdateCompetitor={(id, field, value) =>
                  updateCompetitor(activeSection, section.name, id, field, value)
                }
              />
            </CardContent>
          </Card>
        )}

        {section.button && (
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-blue-900 capitalize">Need inspiration?</h4>
                  <p className="text-sm text-blue-700">View examples and templates for this section</p>
                </div>
                <Button variant="outline" size="sm" className="ml-auto bg-transparent">
                  View Examples
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <>

      <div className="lg:hidden bg-white border-b border-slate-200 p-4 sticky top-0 z-30">
        <div className="flex items-center w-full justify-between">
          <Button variant="ghost" size="sm" onClick={() => setIsMobileSidebarOpen(true)} className="p-2">
            <Menu className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold w-full text-center text-slate-900 capitalize truncate">{activeSection}</h1>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-red-600 cursor-pointer hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          <div className="w-9" />
        </div>
      </div>

      <div className="flex h-screen bg-white overflow-hidden">
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:z-auto overflow-y-auto",
            isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <SidebarNavigation
            sections={businessPlanSections}
            activeSection={activeSection}
            activeSubSection={activeSubSection}
            onSectionChange={handleSectionChange}
            formData={formData}
          />
        </div>

        <main className="flex-1 overflow-y-auto h-screen">


          <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 pb-32">
            <div className="mb-6 sm:mb-8 hidden lg:block">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 capitalize text-balance">{activeSection}</h1>
              {/* {activeSubSection && (
                <h2 className="text-lg sm:text-xl text-slate-600 mt-1 capitalize text-balance">{activeSubSection}</h2>
              )}
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Complete this section to build your comprehensive business plan
              </p> */}
            </div>

            <div className="flex items-start justify-between">
              <div>
              {activeSubSection && (
                <h2 className="text-xl text-slate-800 font-semibold capitalize text-balance">{activeSubSection}</h2>
              )}
              <p className="text-slate-600 mt-1 text-sm">
                Complete this section to build your comprehensive business plan
              </p>

              </div>
                 <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="lg:flex hidden items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 bg-transparent"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>

            {currentSubSection ? (
              <div className="mb-8 sm:mb-12">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-800 mb-4 sm:mb-6 capitalize text-balance">
                  {/* {currentSubSection.name} */}
                </h2>
                {activeSection === "Financials"
                  ? renderFinancialSection(currentSubSection.name)
                  : renderRegularSection(currentSubSection)}
                  
              </div>
            ) : (
              currentSection?.sections.map((section, index) => (
                <div key={index} className="mb-8 sm:mb-12">
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-800 mb-4 sm:mb-6 capitalize text-balance">
                    {section.name}
                  </h2>
                  {activeSection === "Financials" ? renderFinancialSection(section.name) : renderRegularSection(section)}
                </div>
              ))
            )}

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-30 lg:left-80">
              <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={isFirstSubsection}
                  className="flex items-center gap-2 bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>

                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Progress
                    </>
                  )}
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={isLastSubsection}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

        </main>

        <div className={cn('', {
          "block": isLastSubsection,
          "hidden": !isLastSubsection
        })}>
          <PDFExport formData={formData} financialData={financialData}
          // save={saveToDB} 
          />
        </div>
      </div>
    </>
  )
}
