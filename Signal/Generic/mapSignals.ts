export const mapLoader = createSignal(true);
export const mapZoom = createSignal(10);
export const mapReady = createSignal(false);
export const mapSelectedFeature = createSignal<string | null>(null);