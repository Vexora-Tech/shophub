// Product catalogue for the ShopHub demo storefront.
// Images are served locally from /public/products (originally Unsplash photos)
// so the app works offline and renders reliably in screenshots.
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    category: "Audio",
    image: "/products/wireless-headphones.jpg",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    highlights: ["Active noise cancellation", "30-hour battery life", "Wireless over-ear design"],
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    category: "Wearables",
    image: "/products/smart-watch.jpg",
    description:
      "Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant design.",
    highlights: ["Fitness & heart-rate tracking", "Phone notifications", "Water-resistant"],
  },
  {
    id: 3,
    name: "Laptop Stand",
    price: 49.99,
    category: "Workspace",
    image: "/products/laptop-stand.jpg",
    description:
      "Ergonomic aluminum laptop stand that improves posture and workspace organization. Adjustable height and angle.",
    highlights: ["Aluminium build", "Adjustable height & angle", "Ergonomic posture"],
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    category: "Peripherals",
    image: "/products/mechanical-keyboard.jpg",
    description:
      "RGB backlit mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
    highlights: ["Cherry MX switches", "RGB backlighting", "Built for typing & gaming"],
  },
  {
    id: 5,
    name: "USB-C Hub",
    price: 39.99,
    category: "Connectivity",
    image: "/products/usb-c-hub.jpg",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop connectivity.",
    highlights: ["HDMI output", "USB 3.0 ports", "SD card reader"],
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 29.99,
    category: "Peripherals",
    image: "/products/wireless-mouse.jpg",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
    highlights: ["Precision tracking", "Ergonomic shape", "Long battery life"],
  },
  {
    id: 7,
    name: "Monitor Stand",
    price: 79.99,
    category: "Workspace",
    image: "/products/monitor-stand.jpg",
    description:
      "Dual monitor stand with adjustable height and tilt. Frees up desk space and improves ergonomics.",
    highlights: ["Dual-monitor support", "Adjustable height & tilt", "Frees up desk space"],
  },
  {
    id: 8,
    name: "Webcam HD",
    price: 89.99,
    category: "Video",
    image: "/products/webcam-hd.jpg",
    description:
      "1080p HD webcam with auto-focus and built-in microphone. Ideal for video calls and streaming.",
    highlights: ["1080p HD video", "Auto-focus", "Built-in microphone"],
  },
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}

export function getCategories() {
  return ["All", ...new Set(products.map((p) => p.category))];
}

export function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}
