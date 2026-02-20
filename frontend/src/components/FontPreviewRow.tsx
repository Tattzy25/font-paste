"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import { generatePreview } from "@/lib/api"
import { cn } from "@/lib/utils"

interface FontPreviewRowProps {
    fontName: string
    text: string
    size: number
    inverted: boolean
    transparent: boolean
}

export function FontPreviewRow({ fontName, text, size, inverted, transparent }: FontPreviewRowProps) {
    const [imageUrl, setImageUrl] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [downloading, setDownloading] = useState(false)

    // Use effective text to prevent empty requests
    const effectiveText = text.trim() || "Your Text"

    useEffect(() => {
        let active = true

        async function fetchPreview() {
            setLoading(true)
            try {
                // For preview, we use transparent background always to let CSS handle the backing?
                // Actually, user wants "Inverted" mode.
                // If Inverted = Black Text on White BG (or Transparent)
                // If Not Inverted = White Text on Black BG (or Transparent)

                // Wait... user asked for "Inverted" to mean "Dark Mode" vs "Light Mode" previously?
                // Let's stick to the props: 
                // inverted=false (Default) -> White Text
                // inverted=true -> Black Text

                const color = inverted ? "#000000" : "#FFFFFF"

                const response = await generatePreview({
                    text: effectiveText,
                    font_name: fontName,
                    size: size,
                    color: color,
                    background_color: "transparent", // Better for list view so we can style the container
                    padding: 20,
                    output_format: "PNG"
                })

                if (active) {
                    setImageUrl(`data:image/png;base64,${response.image_base64}`)
                }
            } catch (error) {
                console.error(`Failed to load preview for ${fontName}`, error)
            } finally {
                if (active) setLoading(false)
            }
        }

        fetchPreview()
        return () => { active = false }
    }, [effectiveText, fontName, inverted, size]) // Transparent doesn't affect preview generation as we always fetch transparent for UI flexibility

    const handleDownload = async () => {
        setDownloading(true)
        try {
            const color = inverted ? "#000000" : "#FFFFFF"
            // If transparent is true, use 'transparent', else use specific bg color
            // Default BG: inverted=true (Light Mode) -> White BG
            //             inverted=false (Dark Mode) -> Black BG
            const bg = transparent
                ? "transparent"
                : (inverted ? "#FFFFFF" : "#000000")

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"}/render`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    text: effectiveText,
                    font_name: fontName,
                    size: size, // Maybe download slightly larger? Or stick to input.
                    color: color,
                    background_color: bg,
                    padding: 40,
                    output_format: "PNG"
                })
            })

            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `tattoo-${fontName.toLowerCase()}-${effectiveText.replace(/\s+/g, "-").toLowerCase()}.png`
            document.body.appendChild(a)
            a.click()
            window.URL.revokeObjectURL(url)
            document.body.removeChild(a)
        } catch (e) {
            console.error("Download failed", e)
        } finally {
            setDownloading(false)
        }
    }

    return (
        <div className="group relative rounded-xl border border-border/40 bg-card/50 overflow-hidden hover:border-primary/50 transition-all duration-300">
            <div className="flex flex-col md:flex-row items-center gap-4 p-6 min-h-[160px]">
                {/* Meta Info */}
                <div className="w-full md:w-48 shrink-0 flex flex-col gap-1 md:border-r border-border/20 md:pr-6">
                    <span className="text-sm font-medium truncate" title={fontName}>{fontName.replace(/\.(ttf|otf)/i, '')}</span>
                    <span className="text-xs text-muted-foreground">TrueType Font</span>
                </div>

                {/* Preview Area */}
                <div className="flex-1 flex items-center justify-center w-full min-h-[80px]">
                    {loading ? (
                        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground/30" />
                    ) : imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={fontName}
                            className={cn(
                                "max-h-[100px] object-contain transition-all duration-300",
                                inverted ? "drop-shadow-sm" : "drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] filter brightness-110"
                            )}
                        />
                    ) : null}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Button
                        variant="secondary"
                        size="icon"
                        className="h-12 w-12 rounded-full shadow-lg"
                        onClick={handleDownload}
                        disabled={downloading}
                        title="Download PNG"
                    >
                        {downloading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
