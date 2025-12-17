import Image from 'next/image';
import { CSSProperties } from 'react';

interface OptimizedImageProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    priority?: boolean;
    className?: string;
    style?: CSSProperties;
    fill?: boolean;
    objectFit?: 'cover' | 'contain' | 'fill';
}

/**
 * Optimized Image Component
 * Automatically handles WebP conversion, lazy loading, and responsive sizing
 */
export const OptimizedImage = ({
    src,
    alt,
    width,
    height,
    priority = false,
    className = '',
    style,
    fill = false,
    objectFit = 'cover'
}: OptimizedImageProps) => {
    // Convert jpg/webp to webp for better compression
    const optimizedSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');

    if (fill) {
        return (
            <Image
                src={optimizedSrc}
                alt={alt}
                fill
                priority={priority}
                className={className}
                style={{ objectFit, ...style }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
        );
    }

    return (
        <Image
            src={optimizedSrc}
            alt={alt}
            width={width || 800}
            height={height || 600}
            priority={priority}
            className={className}
            style={style}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
        />
    );
};
