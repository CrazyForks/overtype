// Type definitions for OverType
// Project: https://github.com/panphora/overtype
// Definitions generated from JSDoc comments and implementation

export interface Theme {
  name: string;
  colors: {
    bgPrimary?: string;
    bgSecondary?: string;
    text?: string;
    textSecondary?: string;
    h1?: string;
    h2?: string;
    h3?: string;
    strong?: string;
    em?: string;
    link?: string;
    code?: string;
    codeBg?: string;
    blockquote?: string;
    hr?: string;
    syntaxMarker?: string;
    listMarker?: string;
    cursor?: string;
    selection?: string;
    rawLine?: string;
    // Toolbar theme colors
    toolbarBg?: string;
    toolbarIcon?: string;
    toolbarHover?: string;
    toolbarActive?: string;
    border?: string;
  };
}

export interface Stats {
  words: number;
  chars: number;
  lines: number;
  line: number;
  column: number;
}

export interface MobileOptions {
  fontSize?: string;
  padding?: string;
  lineHeight?: string | number;
}

export interface Options {
  // Typography
  fontSize?: string;
  lineHeight?: string | number;
  fontFamily?: string;
  padding?: string;
  
  // Mobile responsive
  mobile?: MobileOptions;
  
  // Native textarea attributes (v1.1.2+)
  textareaProps?: Record<string, any>;
  
  // Behavior
  autofocus?: boolean;
  autoResize?: boolean;      // v1.1.2+ Auto-expand height with content
  minHeight?: string;         // v1.1.2+ Minimum height for autoResize mode
  maxHeight?: string | null;  // v1.1.2+ Maximum height for autoResize mode
  placeholder?: string;
  value?: string;
  
  // Features
  showActiveLineRaw?: boolean;
  showStats?: boolean;
  toolbar?: boolean;
  statsFormatter?: (stats: Stats) => string;
  
  // Theme (deprecated in favor of global theme)
  theme?: string | Theme;
  colors?: Partial<Theme['colors']>;
  
  // Callbacks
  onChange?: (value: string, instance: any) => void;
  onKeydown?: (event: KeyboardEvent, instance: any) => void;
}

export declare class OverType {
  // Public properties
  container: HTMLElement;
  wrapper: HTMLElement;
  textarea: HTMLTextAreaElement;
  preview: HTMLElement;
  statsBar?: HTMLElement;
  toolbar?: any; // Toolbar instance
  shortcuts?: any; // ShortcutsManager instance
  linkTooltip?: any; // LinkTooltip instance
  options: Options;
  initialized: boolean;
  instanceId: number;
  
  // Constructor (returns array when using new)
  constructor(target: string | Element | NodeList | Element[], options?: Options);
  
  // Public methods
  getValue(): string;
  setValue(value: string): void;
  getStats(): Stats;
  getContainer(): HTMLElement;
  focus(): void;
  blur(): void;
  destroy(): void;
  isInitialized(): boolean;
  reinit(options: Options): void;
  showStats(show: boolean): void;
  setTheme(theme: string | Theme): void;
  updatePreview(): void;
  
  // Static properties
  static instances: WeakMap<Element, OverType>;
  static stylesInjected: boolean;
  static globalListenersInitialized: boolean;
  static instanceCount: number;
  static currentTheme: Theme;
  
  // Static methods
  static init(target: string | Element | NodeList | Element[], options?: Options): OverType[];
  static getInstance(element: Element): OverType | null;
  static destroyAll(): void;
  static injectStyles(force?: boolean): void;
  static setTheme(theme: string | Theme, customColors?: Partial<Theme['colors']>): void;
  static initGlobalListeners(): void;
}

// Export themes
export declare const themes: {
  solar: Theme;
  cave: Theme;
};

// Module exports
declare const _default: typeof OverType & {
  OverType: typeof OverType;
  themes: typeof themes;
  init: typeof OverType.init;
  getInstance: typeof OverType.getInstance;
  destroyAll: typeof OverType.destroyAll;
  setTheme: typeof OverType.setTheme;
};

export default _default;