import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface FontSelectorProps {
    fonts: string[]
    selectedFont: string
    onSelect: (font: string) => void
}

export function FontSelector({ fonts, selectedFont, onSelect }: FontSelectorProps) {
    if (!fonts || fonts.length === 0) {
        return <div className="text-muted-foreground text-sm">Loading fonts...</div>
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {fonts.map((font) => (
                <Card
                    key={font}
                    className={cn(
                        "cursor-pointer transition-all hover:border-primary/50 relative overflow-hidden",
                        selectedFont === font ? "border-primary ring-1 ring-primary" : "border-border"
                    )}
                    onClick={() => onSelect(font)}
                >
                    <CardContent className="p-4 flex flex-col items-center justify-center gap-2 h-24">
                        {/* 
                We can't easily preview the actual font here without loading it as a webfont, 
                which we might not have. We'll show the name for now, 
                or maybe fetch a tiny preview image for each?
                For now, just the name. 
             */}
                        <span className="text-lg font-medium truncate w-full text-center">
                            {font.replace(/\.(ttf|otf)$/i, "")}
                        </span>

                        {/* Minimal visual indicator of "Aa" */}
                        <span className="text-2xl opacity-20 absolute bottom-[-10px] right-[-10px] select-none">
                            Aa
                        </span>

                        {selectedFont === font && (
                            <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-0.5">
                                <Check className="w-3 h-3" />
                            </div>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
