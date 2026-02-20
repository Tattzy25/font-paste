"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface UnicodeRowProps {
    styleName: string
    text: string
}

export function UnicodeRow({ styleName, text }: UnicodeRowProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div
            className="group relative rounded-xl border border-border/40 bg-card/50 overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer"
            onClick={handleCopy}
        >
            <div className="flex flex-col md:flex-row items-center gap-4 p-6 min-h-[100px]">
                {/* Meta Info */}
                <div className="w-full md:w-48 shrink-0 flex flex-col gap-1 md:border-r border-border/20 md:pr-6">
                    <span className="text-sm font-medium truncate">{styleName}</span>
                    <span className="text-xs text-muted-foreground">Unicode Text</span>
                </div>

                {/* Content */}
                <div className="flex-1 flex items-center justify-center w-full">
                    <span className="text-2xl md:text-4xl text-center break-all select-all font-medium">
                        {text}
                    </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "h-12 w-12 rounded-full hover:bg-primary/10",
                            copied ? "text-green-500" : "text-muted-foreground group-hover:text-primary"
                        )}
                    >
                        {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
