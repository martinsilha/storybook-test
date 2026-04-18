import type { ImgHTMLAttributes } from 'react';

type AssetSource = string | { src?: string };

type StorybookImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
    src: AssetSource;
    // Kept for compatibility with existing MDX authored for next/image.
    layout?: 'fixed' | 'fill' | 'intrinsic' | 'responsive';
};

function resolveSrc(src: AssetSource): string {
    if (typeof src === 'string') {
        return src;
    }
    if (src && typeof src === 'object' && typeof src.src === 'string') {
        return src.src;
    }
    return '';
}

function normalizeDimension(value: number | string | undefined): number | string | undefined {
    if (typeof value === 'number' && value <= 0) {
        return undefined;
    }
    return value;
}

export function StorybookImage({ src, layout, width, height, ...rest }: StorybookImageProps) {
    void layout;
    const alt = rest.alt ?? '';
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} alt={alt} src={resolveSrc(src)} width={normalizeDimension(width)} height={normalizeDimension(height)} />;
}
