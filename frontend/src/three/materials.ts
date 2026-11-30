// Central palette for the 3D scene. Keep in sync with tailwind scene.* colors.
export const SCENE_COLORS = {
  shieldBase: "#0d3438",
  shieldHighlight: "#1a5056",
  node: "#0a2c30",
  ring: "#7eb6ba",
  line: "#3d6468",
  background: "#f7f5ef",

  // Result-state colors
  genuine: "#4d6b3f",
  genuineLight: "#6b8a55",
  suspicious: "#a14a2c",
  suspiciousLight: "#c26847",
  scanning: "#7eb6ba",
  scanningBright: "#a5d4d8",
} as const;

export const SHIELD_MATERIAL = {
  color: SCENE_COLORS.shieldBase,
  metalness: 0.85,
  roughness: 0.28,
  clearcoat: 0.6,
  clearcoatRoughness: 0.25,
  reflectivity: 0.7,
} as const;

export const SHIELD_HIGHLIGHT_MATERIAL = {
  ...SHIELD_MATERIAL,
  color: SCENE_COLORS.shieldHighlight,
} as const;

export const NODE_MATERIAL = {
  color: SCENE_COLORS.node,
  metalness: 0.7,
  roughness: 0.35,
} as const;

export type ShieldState = "idle" | "scanning" | "genuine" | "suspicious";

export function getShieldColor(state: ShieldState): string {
  switch (state) {
    case "scanning":
      return SCENE_COLORS.scanning;
    case "genuine":
      return SCENE_COLORS.genuine;
    case "suspicious":
      return SCENE_COLORS.suspicious;
    default:
      return SCENE_COLORS.shieldBase;
  }
}