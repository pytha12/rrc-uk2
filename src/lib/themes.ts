export type ThemeId = "t1" | "t2" | "t3" | "t4" | "t5" | "t6" | "t7" | "t8" | "t9" | "t10";

export interface ThemePreset {
  id: ThemeId;
  code: string;
  name: string;
  vibe: string;
  swatches: [string, string, string];
}

export const themePresets: ThemePreset[] = [
  {
    id: "t1",
    code: "T1",
    name: "Obsidian & Champagne",
    vibe: "Architectural museum luxury — deep charcoal, warm alabaster & champagne gold",
    swatches: ["#0E1116", "#B8924A", "#F6F3EC"],
  },
  {
    id: "t2",
    code: "T2",
    name: "Imperial Navy & Brass",
    vibe: "Classic British heritage — deep royal navy, warm ivory & antique brass",
    swatches: ["#0F1C36", "#C4953C", "#FAF8F3"],
  },
  {
    id: "t3",
    code: "T3",
    name: "Cathedral Emerald & Gold",
    vibe: "Restorative modern sanctuary — deep forest emerald, sandstone & honey gold",
    swatches: ["#0E231D", "#C49A45", "#F5F2EA"],
  },
  {
    id: "t4",
    code: "T4",
    name: "Regal Aubergine & Rose",
    vibe: "Grace & spiritual royalty — deep velvet plum, silk pearl & champagne rose",
    swatches: ["#211229", "#C58975", "#FAF6F7"],
  },
  {
    id: "t5",
    code: "T5",
    name: "Espresso & Amber Gold",
    vibe: "Soulful tactile hospitality — roasted umber, travertine linen & burnished amber",
    swatches: ["#1C130E", "#C47D36", "#F7F1E8"],
  },
  {
    id: "t6",
    code: "T6",
    name: "Venetian Burgundy & Gold",
    vibe: "Cathedral majesty — deep oxblood velvet, warm parchment & antique gold",
    swatches: ["#2A0F17", "#C99A49", "#FAF6F2"],
  },
  {
    id: "t7",
    code: "T7",
    name: "Aegean Teal & Champagne",
    vibe: "Peaceful wisdom — deep maritime peacock teal, misty alabaster & warm gold",
    swatches: ["#0E252D", "#C59B52", "#F3F6F6"],
  },
  {
    id: "t8",
    code: "T8",
    name: "Midnight Indigo & Silver",
    vibe: "Contemporary institutional — sapphire midnight, porcelain & brushed platinum",
    swatches: ["#12172E", "#9AA8BE", "#F5F6FA"],
  },
  {
    id: "t9",
    code: "T9",
    name: "Tuscan Olive & Bronze",
    vibe: "Organic Kinfolk editorial — deep olive charcoal, sunlit linen & antique bronze",
    swatches: ["#1E2216", "#B88B44", "#F5F3EA"],
  },
  {
    id: "t10",
    code: "T10",
    name: "Gallery Noir & Porcelain",
    vibe: "Minimal Swiss gallery — crisp porcelain white, jet-noir ink & understated bronze",
    swatches: ["#18181B", "#9A7B4F", "#FCFBF9"],
  },
];
