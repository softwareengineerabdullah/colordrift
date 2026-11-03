// Color Drift - Curated Indie Color Palette (Premium Expansion)
// 40+ colors carefully designed to increase cognitive load at higher scores.
// Colors are ordered roughly by difficulty: 
// - First 10: Distinct, easy to tell apart (Rookie)
// - 11-20: Slightly trickier shades (Focused)
// - 21-30: Deceptive variations (Skilled)
// - 31-40+: Brutally deceptive close-matches and complex names (Elite/Master)

import type { GameColor } from './types';

export const GAME_COLORS: GameColor[] = [
    // TIER 1: Rookie (0-299) - Distinct Core Colors
    { id: 'coral', hex: '#E8655A', label: { tr: 'Mercan', en: 'Coral' } },
    { id: 'ocean', hex: '#4A90D9', label: { tr: 'Okyanus', en: 'Ocean' } },
    { id: 'mint', hex: '#5BC49E', label: { tr: 'Nane', en: 'Mint' } },
    { id: 'amber', hex: '#E8A94E', label: { tr: 'Kehribar', en: 'Amber' } },
    { id: 'lavender', hex: '#9B7ED8', label: { tr: 'Lavanta', en: 'Lavender' } },
    { id: 'rose', hex: '#D96B8C', label: { tr: 'Gül', en: 'Rose' } },
    { id: 'teal', hex: '#3DBDA7', label: { tr: 'Deniz', en: 'Teal' } },
    { id: 'slate', hex: '#6B8299', label: { tr: 'Arduvaz', en: 'Slate' } },
    { id: 'peach', hex: '#E89B7E', label: { tr: 'Şeftali', en: 'Peach' } },
    { id: 'indigo', hex: '#5C6BC0', label: { tr: 'Çivit', en: 'Indigo' } },

    // TIER 2: Focused (300-799) - Trickier Shades & Cool Names
    { id: 'midnight', hex: '#1E3A8A', label: { tr: 'Gece Mavisi', en: 'Midnight' } },
    { id: 'venom', hex: '#10B981', label: { tr: 'Zehir Yeşili', en: 'Venom Green' } },
    { id: 'firebrick', hex: '#B91C1C', label: { tr: 'Ateş Tuğlası', en: 'Firebrick' } },
    { id: 'mustard', hex: '#D97706', label: { tr: 'Hardal', en: 'Mustard' } },
    { id: 'plum', hex: '#701A75', label: { tr: 'Mürdüm', en: 'Plum' } },
    { id: 'salmon', hex: '#F87171', label: { tr: 'Somon', en: 'Salmon' } },
    { id: 'cyan', hex: '#06B6D4', label: { tr: 'Camgöbeği', en: 'Cyan' } },
    { id: 'olive', hex: '#4D7C0F', label: { tr: 'Zeytin', en: 'Olive' } },
    { id: 'ruby', hex: '#9F1239', label: { tr: 'Yakut', en: 'Ruby' } },
    { id: 'sky', hex: '#38BDF8', label: { tr: 'Gökyüzü', en: 'Sky Blue' } },

    // TIER 3: Skilled (800-1499) - Deceptive Variations (High Cognitive Load)
    { id: 'crimson', hex: '#DC2626', label: { tr: 'Kızıl', en: 'Crimson' } }, // Very close to Firebrick
    { id: 'sapphire', hex: '#2563EB', label: { tr: 'Safir', en: 'Sapphire' } }, // Very close to Ocean & Midnight
    { id: 'emerald', hex: '#059669', label: { tr: 'Zümrüt', en: 'Emerald' } }, // Very close to Venom & Mint
    { id: 'gold', hex: '#F59E0B', label: { tr: 'Altın', en: 'Gold' } }, // Very close to Amber & Mustard
    { id: 'amethyst', hex: '#8B5CF6', label: { tr: 'Ametist', en: 'Amethyst' } }, // Very close to Lavender & Plum
    { id: 'magenta', hex: '#D946EF', label: { tr: 'Galibarda', en: 'Magenta' } }, // Tricky pinkish-purple
    { id: 'turquoise', hex: '#14B8A6', label: { tr: 'Turkuaz', en: 'Turquoise' } }, // Very close to Teal & Cyan
    { id: 'charcoal', hex: '#334155', label: { tr: 'Kömür', en: 'Charcoal' } }, // Very close to Slate
    { id: 'tangerine', hex: '#F97316', label: { tr: 'Mandalina', en: 'Tangerine' } }, // Very close to Peach & Coral
    { id: 'royal', hex: '#4338CA', label: { tr: 'Kraliyet', en: 'Royal Blue' } }, // Very close to Indigo

    // TIER 4: Elite / Master (1500+) - Brutally Deceptive & Obscure
    { id: 'blood', hex: '#7F1D1D', label: { tr: 'Kan Kırmızısı', en: 'Blood Red' } }, // Deeper than Ruby
    { id: 'cobalt', hex: '#1D4ED8', label: { tr: 'Kobalt', en: 'Cobalt' } }, // Slightly deeper than Sapphire
    { id: 'forest', hex: '#166534', label: { tr: 'Orman Yeşili', en: 'Forest Green' } }, // Darker than Emerald
    { id: 'bronze', hex: '#B45309', label: { tr: 'Bronz', en: 'Bronze' } }, // Darker than Gold/Mustard
    { id: 'orchid', hex: '#C026D3', label: { tr: 'Orkide', en: 'Orchid' } }, // Pinker than Amethyst
    { id: 'clay', hex: '#9A3412', label: { tr: 'Kil Toprağı', en: 'Clay' } }, // Brownish Orange
    { id: 'steel', hex: '#475569', label: { tr: 'Çelik Gri', en: 'Steel Grey' } }, // Brighter than Charcoal
    { id: 'periwinkle', hex: '#818CF8', label: { tr: 'Cezayir Menekşesi', en: 'Periwinkle' } }, // Complex bluish-purple
    { id: 'aquamarine', hex: '#2DD4BF', label: { tr: 'Akuamarin', en: 'Aquamarine' } }, // Lighter than Turquoise
    { id: 'maroon', hex: '#831843', label: { tr: 'Bordo', en: 'Maroon' } }, // Purplish dark red
];

// Warm-tinted subset for reverse mode (color psychology)
export const REVERSE_BG_HUE_SHIFT = 10; // degrees warmer

export function getColorsForDifficulty(score: number, cardCount: number): GameColor[] {
    // Determine the pool size based on score
    let poolSize = 10; // Core colors for Rookie (0-299)
    if (score >= 300) poolSize = 20; // Focused (300-800)
    if (score >= 800) poolSize = 30; // Skilled (800-1500)
    if (score >= 1500) poolSize = GAME_COLORS.length; // Elite/Master: All 40 colors

    // Safety check: ensure pool is big enough for cards
    poolSize = Math.max(poolSize, cardCount + 2);

    return GAME_COLORS.slice(0, Math.min(poolSize, GAME_COLORS.length));
}
