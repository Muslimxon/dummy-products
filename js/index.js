let btn = document.getElementById('getProducts');
let productList = document.getElementById('productList');

btn.addEventListener('click', () => {
  fetchProducts();
});

function fetchProducts() {
  fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data => {
      productList.innerHTML = '';

      data.products.forEach(product => {
        let card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
          <img src="${product.thumbnail}">
          <h3>${product.title}</h3>
          <p>${product.description.slice(0, 70)}...</p>
          <p class="price">$${product.price}</p>
        `;

        productList.appendChild(card);
      });
    })
    .catch(err => console.log(err));
}
