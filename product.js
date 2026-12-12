const iphoneProducts = [
  {
    id: "prod-1",
    detailId: 1,
    name: "Clear Silicon Case",
    price: 299,
    cardImage: "iphone18pro.jpg",
    cartImage: "iphone18pro.jpg",
    modelSelectId: "model-1",
    defaultColor: "#e0e0e0"
  },
  {
    id: "prod-2",
    detailId: 2,
    name: "Matte Black Slim Case",
    price: 399,
    cardImage: "iphone 16 pro.jpg",
    cartImage: "iphone 16 pro.jpg",
    modelSelectId: "model-2",
    defaultColor: "#2b2b2b"
  },
  {
    id: "prod-3",
    detailId: 3,
    name: "Leather Armor Case",
    price: 399,
    cardImage: "iphone 16 e.jpg",
    cartImage: "iphone 16 e.jpg",
    modelSelectId: "model-3",
    defaultColor: "#8b4513"
  },
  {
    id: "prod-4",
    detailId: 4,
    name: "Carbon Fiber Case",
    price: 499,
    cardImage: "iphone.jpg",
    cartImage: "iphone.jpg",
    modelSelectId: "model-4",
    defaultColor: "#333333"
  },
  {
    id: "prod-5",
    detailId: 5,
    name: "Gradient Glass Case",
    price: 499,
    cardImage: "iphhone 17.jpg",
    cartImage: "iphhone 17.jpg",
    modelSelectId: "model-5",
    defaultColor: "#ff69b4"
  },
  {
    id: "prod-6",
    detailId: 6,
    name: "Rugged Defender Case",
    price: 599,
    cardImage: "iphonenavyblue.jpg",
    cartImage: "iphone 17 pro.jpg",
    modelSelectId: "model-6",
    defaultColor: "#556b2f"
  }
];

if (typeof renderProducts === "function") {
  renderProducts(iphoneProducts, "iPhone Mobile Cases");
}
