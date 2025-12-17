/**
 * Image Optimization Script
 * Converts images to WebP format and optimizes file sizes
 * Run with: node scripts/optimize-images.js
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const publicDir = path.join(__dirname, '../public');

const imageConfigs = [
    // Hero images - large, full width
    { name: 'event-1.jpg', width: 1600, quality: 85 },
    { name: 'balloon-wall.jpg', width: 1600, quality: 85 },
    { name: 'arch-installations.jpg', width: 1600, quality: 85 },

    // Installation showcase - medium-large
    { name: 'centerpieces.webp', width: 1200, quality: 85 },
    { name: 'custom-bouquet.jpg', width: 1200, quality: 85 },

    // Event photos - medium
    { name: 'event-2.jpg', width: 1000, quality: 80 },
    { name: 'event-3.jpg', width: 1000, quality: 80 },
    { name: 'event-4.jpg', width: 1000, quality: 80 },
    { name: 'event-5.jpg', width: 1000, quality: 80 },
    { name: 'event-6.webp', width: 1000, quality: 80 },

    // Design showcase
    { name: 'number-balloons.jpg', width: 1000, quality: 80 },
    { name: 'organic designs.jpg', width: 1000, quality: 80 }
];

async function optimizeImages() {
    console.log('🎈 Starting image optimization...\n');

    for (const config of imageConfigs) {
        const inputPath = path.join(publicDir, config.name);
        // Skip if already WebP, or create WebP version
        const outputPath = config.name.endsWith('.webp')
            ? inputPath
            : path.join(publicDir, `${path.parse(config.name).name}.webp`);

        if (!fs.existsSync(inputPath)) {
            console.log(`⚠️  File not found: ${config.name}`);
            continue;
        }

        try {
            const stats = fs.statSync(inputPath);
            const originalSize = (stats.size / 1024).toFixed(2);

            // Only convert non-WebP files
            if (!config.name.endsWith('.webp')) {
                await sharp(inputPath)
                    .resize(config.width, null, {
                        withoutEnlargement: true,
                        fit: 'contain',
                        background: { r: 255, g: 255, b: 255, alpha: 1 }
                    })
                    .webp({ quality: config.quality })
                    .toFile(outputPath);

                const optimizedStats = fs.statSync(outputPath);
                const optimizedSize = (optimizedStats.size / 1024).toFixed(2);
                const savings = (((stats.size - optimizedStats.size) / stats.size) * 100).toFixed(1);

                console.log(`✅ ${config.name}`);
                console.log(`   Original: ${originalSize}KB → WebP: ${optimizedSize}KB (${savings}% smaller)\n`);
            } else {
                // For existing WebP, just optimize in place
                await sharp(inputPath)
                    .resize(config.width, null, { withoutEnlargement: true })
                    .webp({ quality: config.quality })
                    .toFile(outputPath);

                const optimizedStats = fs.statSync(outputPath);
                const optimizedSize = (optimizedStats.size / 1024).toFixed(2);
                console.log(`✅ ${config.name} (optimized)`);
                console.log(`   Size: ${optimizedSize}KB\n`);
            }
        } catch (error) {
            console.log(`❌ Error optimizing ${config.name}: ${error.message}\n`);
        }
    }

    console.log('🎈 Optimization complete!\n');
    console.log('Next steps:');
    console.log('1. WebP files have been created in public/');
    console.log('2. Update image paths in page.tsx to use .webp files');
    console.log('3. Use Next.js Image component for automatic optimization\n');
}

optimizeImages().catch(console.error);
