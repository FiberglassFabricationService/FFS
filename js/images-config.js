/* IMAGE CONFIG: the one place that lists every image on the site.
   To REPLACE an image: upload your photo with the SAME file name (e.g. images/products/ac-container.jpg). No edit needed here.
   To use a DIFFERENT file name: change the path on that line.
   If the .jpg file is missing, the site shows the .svg illustration with the same name. */
const IMAGES = {
  // Home page hero background (index.html), 1920x1080
  'hero-workshop': 'images/hero/hero-workshop.jpg',

  // About page photo (about.html), 1200x900
  'about-workshop': 'images/hero/about-workshop.jpg',

  // Home page video thumbnail (index.html), 1280x720
  'intro-thumbnail': 'images/video-thumbnail/intro-thumbnail.jpg',

  // Product cards (index.html, products.html), 1200x900
  'fiberglass-storage-unit': 'images/products/fiberglass-storage-unit.jpg',
  'ac-container': 'images/products/ac-container.jpg',
  'fiberglass-delivery-box': 'images/products/fiberglass-delivery-box.jpg',
  'custom-fiberglass-product': 'images/products/custom-fiberglass-product.jpg',
  'other-fiberglass-products': 'images/products/other-fiberglass-products.jpg',

  // Service cards (index.html, services.html), 1200x900
  'car-bumper-repair': 'images/services/car-bumper-repair.jpg',
  'bus-bumper-repair': 'images/services/bus-bumper-repair.jpg',
  'truck-bumper-repair': 'images/services/truck-bumper-repair.jpg',
  'fiberglass-parts-repair': 'images/services/fiberglass-parts-repair.jpg',
  'vehicle-restoration': 'images/services/vehicle-restoration.jpg',
  'body-components-repair': 'images/services/body-components-repair.jpg',
  'airbag-services': 'images/services/airbag-services.jpg',

  // Gallery tiles (index.html preview shows the first 4, gallery.html all 8), 1200x1200
  'gallery-manufacturing': 'images/gallery/gallery-manufacturing.jpg',
  'gallery-storage-unit': 'images/gallery/gallery-storage-unit.jpg',
  'gallery-ac-container': 'images/gallery/gallery-ac-container.jpg',
  'gallery-delivery-box': 'images/gallery/gallery-delivery-box.jpg',
  'gallery-bumper-repair': 'images/gallery/gallery-bumper-repair.jpg',
  'gallery-before-after': 'images/gallery/gallery-before-after.jpg',
  'gallery-workshop': 'images/gallery/gallery-workshop.jpg',
  'gallery-custom-fabrication': 'images/gallery/gallery-custom-fabrication.jpg',
};
// Company introduction video: upload your file to videos/ and change the path if the name differs.
const VIDEO = { src: 'videos/intro.mp4' };
