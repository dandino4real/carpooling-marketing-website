const Jimp = require('jimp');
const path = require('path');

const imagePath = path.join(__dirname, '../public/images/logo-dark.png');

Jimp.read(imagePath)
  .then((image) => {
    // Define a threshold to consider a pixel "black"
    const threshold = 25; // Out of 255 (about 10% tolerance)

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];

      // If the pixel is very dark (close to black), make it transparent
      if (red <= threshold && green <= threshold && blue <= threshold) {
        this.bitmap.data[idx + 3] = 0; // Alpha channel to 0
      }
    });

    return image.writeAsync(imagePath);
  })
  .then(() => {
    console.log('Successfully removed dark background!');
  })
  .catch((err) => {
    console.error('Error processing image:', err);
  });
