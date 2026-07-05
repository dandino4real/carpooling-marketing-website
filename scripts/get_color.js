const Jimp = require('jimp');
const path = require('path');

const imagePath = path.join(__dirname, '../public/images/logo-dark.png');

Jimp.read(imagePath)
  .then((image) => {
    let bestGreen = { r: 0, g: 0, b: 0, maxG: 0 };
    
    // Scan for the most "green" pixel that isn't white
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      const a = this.bitmap.data[idx + 3];

      // Ignore transparent pixels
      if (a === 0) return;
      
      // Look for pixels with high green, lower red and blue
      if (g > bestGreen.maxG && g > r * 1.5 && g > b * 1.5) {
        bestGreen = { r, g, b, maxG: g };
      }
    });

    const toHex = (n) => {
      const hex = n.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    
    const hexColor = `#${toHex(bestGreen.r)}${toHex(bestGreen.g)}${toHex(bestGreen.b)}`;
    console.log(`Found logo green color: ${hexColor}`);
  })
  .catch((err) => {
    console.error('Error processing image:', err);
  });
