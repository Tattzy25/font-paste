"use client"

import React, { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Loader2, Grid3X3, Palette } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { fetchFonts } from "@/lib/api"
import { useDebounce } from "@/lib/useDebounce"
import { getFancyTextVariations } from "@/lib/unicode"
import { FontPreviewRow } from "./FontPreviewRow"
import { UnicodeRow } from "./UnicodeRow"

export function TattooGenerator() {
    const [text, setText] = useState("")
    const [fonts, setFonts] = useState<string[]>([])
    const [size, setSize] = useState([100])
    const [loadingFonts, setLoadingFonts] = useState(true)

    // View State
    const [isInverted, setIsInverted] = useState(false) // Toggle between Dark/Light preview base
    const [isTransparent, setIsTransparent] = useState(false) // Toggle transparent downloads

    const debouncedText = useDebounce(text, 500)
    const debouncedSize = useDebounce(size[0], 500)

    // Fancy Text Logic
    // We want to show fancy text styles intermixed or at the top/bottom?
    // Let's put them at the top as "Quick Styles" or at bottom?
    // User said "I don't think you should have two sections... whatever they type... it automatically shows all at once"
    // So a big list. Let's append unicode styles to the end or beginning.
    // FontSpace usually shows Fonts first. Let's do Fonts -> Unicode.

    const fancyTextVariations = getFancyTextVariations(debouncedText || "Your Ink")

    useEffect(() => {
        async function loadFonts() {
            try {
                const fontList = await fetchFonts()
                setFonts(fontList)
            } catch (error) {
                console.error("Failed to load fonts", error)
            } finally {
                setLoadingFonts(false)
            }
        }
        loadFonts()
    }, [])

    return (
        <div className="w-full max-w-6xl mx-auto space-y-8 pb-20">

            {/* STICKY HEADER */}
            <div className="sticky top-4 z-50 bg-background/80 backdrop-blur-xl border border-border/50 p-6 rounded-2xl shadow-2xl space-y-6">

                {/* Main Input */}
                <div className="relative">
                    <Input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="h-16 text-2xl md:text-4xl font-black bg-secondary/50 border-input pl-6 rounded-xl tracking-tight"
                        placeholder="TYPE YOUR TATTOO..."
                    />
                </div>

                {/* Controls Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                    {/* Size Slider */}
                    <div className="flex items-center gap-4 flex-1 w-full md:max-w-xs">
                        <span className="text-xs font-mono text-muted-foreground w-12 text-right">{size[0]}px</span>
                        <Slider
                            value={size}
                            onValueChange={setSize}
                            min={40}
                            max={200}
                            step={10}
                            className="flex-1"
                        />
                    </div>

                    <div className="h-8 w-px bg-border hidden md:block" />

                    {/* Toggles */}
                    <div className="flex items-center gap-6">
                        {/* Invert / Theme Mode */}
                        <div className="flex items-center gap-2">
                            <Palette className="w-4 h-4 text-muted-foreground" />
                            <Label htmlFor="invert-mode" className="text-xs font-medium cursor-pointer">
                                {isInverted ? "Light Preview" : "Dark Preview"}
                            </Label>
                            <Switch
                                id="invert-mode"
                                checked={isInverted}
                                onCheckedChange={setIsInverted}
                            />
                        </div>

                        {/* Transparent Toggle */}
                        <div className="flex items-center gap-2">
                            <Grid3X3 className="w-4 h-4 text-muted-foreground" />
                            <Label htmlFor="transparent-mode" className="text-xs font-medium cursor-pointer">
                                Transparent
                            </Label>
                            <Switch
                                id="transparent-mode"
                                checked={isTransparent}
                                onCheckedChange={setIsTransparent}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* RESULTS LIST */}
            <div className="space-y-4 min-h-[50vh]">
                {loadingFonts ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    </div>
                ) : (
                    <>
                        {/* 1. FONT PREVIEWS (IMAGES) */}
                        {fonts.map((font) => (
                            <FontPreviewRow
                                key={font}
                                fontName={font}
                                text={debouncedText}
                                size={debouncedSize}
                                inverted={isInverted}
                                transparent={isTransparent}
                            />
                        ))}

                        {/* Separator / Header for Unicode */}
                        {/* User wanted it unified, but visually distinguishing "Legacy/Unicode" from "Custom Fonts" helps */}
                        <div className="relative py-8 flex items-center justify-center">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-border/30" />
                            </div>
                            <span className="relative bg-background px-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                                Standard Text Styles
                            </span>
                        </div>

                        {/* 2. UNICODE PREVIEWS (TEXT) */}
                        {fancyTextVariations.map((item) => (
                            <UnicodeRow
                                key={item.name}
                                styleName={item.name}
                                text={item.result}
                            />
                        ))}
                    </>
                )}
            </div>

        </div>
    )
}
