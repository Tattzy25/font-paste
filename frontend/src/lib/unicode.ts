export const fancyTextMap: Record<string, (text: string) => string> = {
    "Gothic": (text) => text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        // Mathematical Fraktur
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D504 + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D51E + code - 97);
        return char;
    }),
    "Bold Gothic": (text) => text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        // Mathematical Bold Fraktur
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D56C + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D586 + code - 97);
        return char;
    }),
    "Cursive": (text) => text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        // Mathematical Script
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D49C + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D4B6 + code - 97);
        return char;
    }),
    "Bold Cursive": (text) => text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        // Mathematical Bold Script
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D4D0 + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D4EA + code - 97);
        return char;
    }),
    "Doublestruck": (text) => text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        // Mathematical Double-Struck
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D538 + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D552 + code - 97);
        return char;
    }),
    "Bubbles": (text) => text.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        // Circled
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x24B6 + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x24D0 + code - 97);
        return char;
    }),
    "Small Caps": (text) => text.replace(/[a-z]/g, (char) => {
        const map: Record<string, string> = {
            'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ꜰ', 'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ', 'j': 'ᴊ', 'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ', 's': 'ꜱ', 't': 'ᴛ', 'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x', 'y': 'ʏ', 'z': 'ᴢ'
        };
        return map[char] || char;
    }).toUpperCase(), // Small caps usually just affects lowercase logic but widely used as uppercase replacement
};

export const getFancyTextVariations = (text: string) => {
    return Object.entries(fancyTextMap).map(([name, transform]) => ({
        name,
        result: transform(text)
    }));
};
