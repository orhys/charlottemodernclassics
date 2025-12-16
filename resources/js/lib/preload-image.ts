export function preloadImage(src: string): void {
    if (!src) return;

    const img = new Image();
    img.decoding = "async";
    img.loading = "eager";
    img.src = src;
}
