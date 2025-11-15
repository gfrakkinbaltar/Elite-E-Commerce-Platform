"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Ruler } from "lucide-react"

interface SizeRecommendationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SizeRecommendationModal({ open, onOpenChange }: SizeRecommendationModalProps) {
  const [wristSize, setWristSize] = useState("")
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    setIsAnalyzing(true)

    // Simulate AI analysis
    setTimeout(() => {
      const size = Number.parseFloat(wristSize)
      let rec = "40mm"

      if (size < 16) {
        rec = "38mm"
      } else if (size > 18) {
        rec = "42mm"
      }

      setRecommendation(rec)
      setIsAnalyzing(false)
    }, 1500)
  }

  const handleClose = () => {
    setWristSize("")
    setRecommendation(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md glass border-primary/20 shadow-luxury">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            AI Size Recommendation
          </DialogTitle>
          <DialogDescription className="text-muted-foreground leading-relaxed text-luxury">
            Get a personalized case size recommendation based on your wrist measurements.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {!recommendation ? (
            <>
              <div className="space-y-3">
                <Label htmlFor="wrist-size" className="text-sm uppercase tracking-wider text-luxury">
                  Wrist Circumference (cm)
                </Label>
                <div className="relative">
                  <Input
                    id="wrist-size"
                    type="number"
                    placeholder="16.5"
                    value={wristSize}
                    onChange={(e) => setWristSize(e.target.value)}
                    className="pl-10 bg-input border-border text-foreground"
                  />
                  <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground text-luxury">
                  Measure your wrist at the widest point where you wear your watch
                </p>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={!wristSize || isAnalyzing}
                className="w-full uppercase tracking-widest"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Analyzing...
                  </>
                ) : (
                  "Get Recommendation"
                )}
              </Button>
            </>
          ) : (
            <div className="space-y-6 py-4">
              <div className="glass p-6 rounded-lg border border-primary/20 text-center space-y-3">
                <div className="text-sm uppercase tracking-widest text-primary text-luxury">Recommended Size</div>
                <div className="font-serif text-5xl text-primary">{recommendation}</div>
                <p className="text-sm text-muted-foreground text-luxury">
                  Based on your {wristSize}cm wrist circumference
                </p>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="text-luxury">✓ Optimal proportion for your wrist size</p>
                <p className="text-luxury">✓ Comfortable all-day wear</p>
                <p className="text-luxury">✓ Classic aesthetic balance</p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setRecommendation(null)} className="flex-1">
                  Try Again
                </Button>
                <Button onClick={handleClose} className="flex-1">
                  Apply Size
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
