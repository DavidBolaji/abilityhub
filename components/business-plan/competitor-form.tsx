"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Trash2, Plus } from "lucide-react"

interface CompetitorFormProps {
  competitors: any[]
  onAddCompetitor: () => void
  onRemoveCompetitor: (id: string) => void
  onUpdateCompetitor: (id: string, field: string, value: string) => void
}

export function CompetitorForm({
  competitors = [],
  onAddCompetitor,
  onRemoveCompetitor,
  onUpdateCompetitor,
}: CompetitorFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Key Competitors</h3>
        <Button type="button" onClick={onAddCompetitor} className="flex items-center gap-2" size="sm">
          <Plus className="w-4 h-4" />
          Add Competitor
        </Button>
      </div>

      {competitors.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          <p>No competitors added yet. Click "Add Competitor" to get started.</p>
        </div>
      )}

      {competitors.map((competitor, index) => (
        <div key={competitor.id} className="bg-slate-50 rounded-lg p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-slate-900">Competitor {index + 1}</h4>
            <Button
              onClick={() => onRemoveCompetitor(competitor.id)}
              variant="outline"
              size="sm"
              type="button"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Company Name</label>
              <Input
                value={competitor.companyName || ""}
                onChange={(e) => onUpdateCompetitor(competitor.id, "companyName", e.target.value)}
                placeholder="Enter competitor company name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Strengths</label>
                <Textarea
                  value={competitor.strengths || ""}
                  onChange={(e) => onUpdateCompetitor(competitor.id, "strengths", e.target.value)}
                  placeholder="What are their key strengths?"
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Weaknesses</label>
                <Textarea
                  value={competitor.weaknesses || ""}
                  onChange={(e) => onUpdateCompetitor(competitor.id, "weaknesses", e.target.value)}
                  placeholder="What are their weaknesses?"
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Opportunities</label>
                <Textarea
                  value={competitor.opportunities || ""}
                  onChange={(e) => onUpdateCompetitor(competitor.id, "opportunities", e.target.value)}
                  placeholder="What opportunities do they have?"
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Threats</label>
                <Textarea
                  value={competitor.threats || ""}
                  onChange={(e) => onUpdateCompetitor(competitor.id, "threats", e.target.value)}
                  placeholder="What threats do they face?"
                  className="min-h-[100px]"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
