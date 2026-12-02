/** Unity UI Kit v1.3.1 — Type definitions for unity-ui-kit-complete.json */

export interface UnityUIKit {
  meta: Meta;
  colors: Colors;
  typography: Typography;
  spacing: Spacing;
  effects: Record<string, EffectStyle>;
  components: ComponentSet[];
  icons: { _ref: string; count: number };
  usage: UsageSnippets;
}

export interface Meta {
  name: string;
  figmaFileKey: string;
  figmaFileUrl: string;
  libraryKey: string;
  fontFamily: string;
  totalComponentSets: number;
  totalIcons: number;
  version: string;
  exportedAt: string;
}

export interface ColorToken {
  key: string;
  hex: string;
  rgb?: [number, number, number];
  usage?: string;
}

export interface Colors {
  collectionKey: string;
  modes: ["Light", "Dark"];
  primitives: Record<string, ColorToken>;
  semantic: {
    collectionKey: string;
    tokens: Record<string, ColorToken>;
  };
}

export interface TextStyle {
  key: string;
  weight: "Light" | "Regular" | "SemiBold" | "Bold";
  size: number;
  lineHeight: string;
}

export interface Typography {
  fontFamily: string;
  fontWeights: string[];
  styles: Record<string, TextStyle>;
}

export interface SpacingToken {
  key: string;
  value: number;
}

export interface Spacing {
  collectionKey: string;
  tokens: Record<string, SpacingToken>;
}

export interface EffectStyle {
  key: string;
  type: "DROP_SHADOW";
  offset: [number, number];
  blur: number;
  spread: number;
  color: string;
}

export interface ComponentProperty {
  type: "VARIANT" | "BOOLEAN" | "TEXT" | "INSTANCE_SWAP";
  key: string;
  options?: string[];
  default?: string | boolean;
  preferredValues?: Array<{ type: string; key: string }>;
}

export interface ComponentDependency {
  name: string;
  key: string;
}

export interface ComponentSet {
  name: string;
  key: string;
  nodeId: string;
  page: string;
  properties: Record<string, ComponentProperty>;
  dependencies?: ComponentDependency[];
  deprecated?: boolean;
}

export interface IconEntry {
  key: string;
  nodeId: string;
}

export interface IconsFile {
  meta: { name: string; version: string; exportedAt: string; totalIcons: number };
  icons: Record<string, IconEntry>;
}

export interface MaterialIconsFile {
  meta: {
    name: string;
    version: string;
    exportedAt: string;
    totalIcons: number;
    cdn: string;
    usage: string;
  };
  icons: string[];
}

export interface MaterialIconResult {
  name: string;
  usage: string;
}

export interface UsageSnippets {
  importVariable: string;
  importStyle: string;
  importComponentSet: string;
  importComponent: string;
  bindColorToFill: string;
  bindSpacing: string;
  applyTextStyle: string;
  applyEffect: string;
  loadFonts: Array<{ family: string; style: string }>;
}

/* ---------------------------------------------------------------------------
 * Runtime API exported by `require('@ux-team/unity-ui-kit')` / `import kit from '@ux-team/unity-ui-kit'`
 * ------------------------------------------------------------------------- */

declare const unityUIKit: {
  meta: Meta;
  colors: Colors;
  typography: Typography;
  spacing: Spacing;
  effects: Record<string, EffectStyle>;
  components: ComponentSet[];
  icons: Record<string, IconEntry>;
  materialIcons: MaterialIconsFile;
  usage: UsageSnippets;

  /** Find a non-deprecated component set by its Figma name, e.g. "button_unity". */
  getComponent(name: string): ComponentSet | undefined;
  /** Find a component set by its Figma key. */
  getComponentByKey(key: string): ComponentSet | undefined;
  /** Look up a Figma icon component by name. */
  getIcon(name: string): IconEntry | null;
  /** Check a Material Symbols icon name and get its HTML usage snippet. */
  getMaterialIcon(name: string): MaterialIconResult | null;
  /** All available Material Symbols icon names. */
  listMaterialIcons(): string[];
  /** Primitive or semantic color token by name. */
  getColor(name: string): ColorToken | null;
  /** Spacing token by name. */
  getSpacing(name: string): SpacingToken | null;
  /** Text style by name. */
  getTextStyle(name: string): TextStyle | null;
  /** Effect (shadow) style by name. */
  getEffect(name: string): EffectStyle | null;
  /** All component sets; pass { deprecated: true } to include deprecated ones. */
  listComponents(options?: { deprecated?: boolean }): ComponentSet[];
};

export default unityUIKit;
