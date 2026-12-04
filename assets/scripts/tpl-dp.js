const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const product = products.find(
  product => String(product.id) === String(productId)
);

const productDetail = document.querySelector("#product-image");

document.title = product.name;

productDetail.innerHTML = `
  <img src="./data/imgs/${product.image}" alt="${product.name}">
`;