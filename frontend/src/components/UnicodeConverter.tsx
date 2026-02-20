import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Copy } from "lucide-react"
import { getFancyTextVariations, fancyTextMap } from "@/lib/unicode"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface UnicodeConverterProps {
    text: string
}

export function UnicodeConverter({ text }: UnicodeConverterProps) {
    const variations = getFancyTextVariations(text || "Your Text")
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

    const handleCopy = (content: string, index: number) => {
        navigator.clipboard.writeText(content)
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
    }

    return (
        <div className="space-y-4">
            <h3 className="text-xl font-bold uppercase tracking-wider flex items-center gap-2">
                <span className="text-primary">✨</span> Copy & Paste Styles
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {variations.map((item, index) => (
                    <Card
                        key={item.name}
                        className="group relative overflow-hidden transition-all hover:border-primary/50 bg-secondary/5 border-border/50"
                        onClick={() => handleCopy(item.result, index)}
                    >
                        <div className="p-4 flex items-center justify-between gap-4 cursor-pointer">
                            <div className="flex flex-col min-w-0">
                                <span className="text-xs text-muted-foreground uppercase tracking-widest mb-1 opacity-70">
                                    {item.name}
                                </span>
                                <span className="text-lg font-medium truncate">
                                    {item.result}
                                </span>
                            </div>

                            <Button
                                size="icon"
                                variant="ghost"
                                className={cn(
                                    "shrink-0 transition-all opacity-0 group-hover:opacity-100",
                                    copiedIndex === index && "opacity-100 text-green-500 hover:text-green-500 hover:bg-green-500/10"
                                )}
                            >
                                {copiedIndex === index ? (
                                    <Check className="w-5 h-5" />
                                ) : (
                                    <Copy className="w-5 h-5" />
                                )}
                            </Button>
                        </div>

                        {/* Click feedback ripple could go here */}
                    </Card>
                ))}
            </div>
        </div>
    )
}
