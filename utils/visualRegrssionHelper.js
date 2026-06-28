const pixelmatch = require('pixelmatch').default;
const { PNG } = require('pngjs');
const fs = require('fs');
const path = require('path');

class VisualRegressionHelper {
    async compareImages(imageName) {
        const baselinePath = path.join(__dirname, '../screenshots/baseline', imageName);
        const currentPath = path.join(__dirname, '../screenshots/current', imageName);
        const diffPath = path.join(__dirname, '../screenshots/diff', imageName);
        if (!fs.existsSync(currentPath)) {
            throw new Error(`Current image not found: ${currentPath}.`);
        }

        if (!fs.existsSync(baselinePath)) {
            const baselineDir = path.dirname(baselinePath);
            if (!fs.existsSync(baselineDir)) {
                fs.mkdirSync(baselineDir, { recursive: true });
            }
            fs.copyFileSync(currentPath, baselinePath);
            return { hasBaseline: false };
        }

        const baseline = PNG.sync.read(fs.readFileSync(baselinePath));
        const current = PNG.sync.read(fs.readFileSync(currentPath));

        const { width, height } = baseline;

        const diff = new PNG({ width, height });

        const diffPixels = pixelmatch(
            baseline.data,
            current.data,
            diff.data,
            width,
            height,
            { threshold: 0.1 }
        );

        if (diffPixels > 0) {
            const diffDir = path.dirname(diffPath);
            if (!fs.existsSync(diffDir)) {
                fs.mkdirSync(diffDir, { recursive: true });
            }
            fs.writeFileSync(diffPath, PNG.sync.write(diff));
        } else {
            if (fs.existsSync(diffPath)) {
                fs.unlinkSync(diffPath);
            }
        }

        const match = diffPixels === 0;
        const totalPixels = width * height;
        const matchPercentage = 100 - ((diffPixels / totalPixels) * 100);

        return { match, diffPixels, matchPercentage, hasBaseline: true };
    }
}

module.exports = VisualRegressionHelper;
