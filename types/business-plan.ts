export interface FormField {
  label: string
  type: "input" | "textarea" | "radio" | "checkbox" | "select" | "calendar"  | "options" //
  options?: string[] | any[]
  answer?: any[]
  no_of_textarea?: string
}

export interface Section {
  name: string
  forms?: FormField[]
  form?: FormField[]
  button?: any[]
  note?: string
}

export interface BusinessPlanSection {
  title: string
  sections: Section[]
}

export interface FormData {
  [sectionTitle: string]: {
    [sectionName: string]: {
      [fieldLabel: string]: any
    }
  }
}

export interface FinancialData {
  startupCosts: {
    pastPurchases: Array<{ name: string; cost: number }>
    startupCostSheet: {
      ownerContributed: number
      loan: number
      businessDevelopmentBank: number
      aboriginalFinancialInstitution: number
      grant: number
    }
    expenses: Array<{ category: string; cost: number; ownerContributed: number }>
  }
  salesForecast: {
    assumptions: string
    yearOne: {
      averageSale: number
      salesPerMonth: Array<{ month: string; sales: number; total: number }>
    }
    yearTwo: {
      averageSale: number
      salesPerMonth: Array<{ month: string; sales: number; total: number }>
    }
  }
  cashflow: {
    marketOverview: string
    expenses: Array<{ category: string; amount: number }>
  }
}
