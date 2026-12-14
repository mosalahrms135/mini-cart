const listItemes = [
  {
    id: 1,
    Name: "iphon15",
    price: 45000,
    category: "Phones",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.8,
  },
  {
    id: 2,
    Name: "samsung Galaxy S24",
    price: 38000,
    category: "Phones",
    image:
      "https://images.unsplash.com/photo-1706372124839-f35d821ccd24?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.6,
  },
  {
    id: 3,
    Name: "Dell Xps 13",
    price: 52000,
    category: "Laptops",
    image:
      "https://images.unsplash.com/photo-1720556405438-d67f0f9ecd44?q=80&w=530&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.7,
  },
  {
    id: 4,
    Name: "HP Pavilion 15",
    price: 24000,
    category: "Laptops",
    image:
      "https://images.unsplash.com/photo-1622050756792-5b1180bbb873?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.2,
  },
  {
    id: 5,
    Name: "Sony WH-1000XM5",
    price: 14000,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1612858249816-5a91a9fb9886?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.9,
  },
  {
    id: 6,
    Name: "JBL Flip 6",
    price: 5500,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1558537348-c0f8e733989d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.5,
  },
  {
    id: 7,
    Name: "Nike Air Max",
    price: 4200,
    category: "Shoes",
    image:
      "https://images.unsplash.com/photo-1620138546344-7b2c38516edf?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.4,
  },
  {
    id: 8,
    Name: "Adidas Ultrboost",
    price: 5800,
    category: "Shoes",
    image:
      "https://images.unsplash.com/photo-1656057903797-175389ce695d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.6,
  },
  {
    id: 9,
    Name: "Casio G-Shock",
    price: 3500,
    category: "Watches",
    image:
      "https://images.unsplash.com/photo-1684823026928-a4c4e160bec2?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.3,
  },
  {
    id: 10,
    Name: "Apple Watch SE",
    price: 12000,
    category: "Watches",
    image:
      "https://images.unsplash.com/photo-1616353329366-b5546ca70b1a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    rate: 4.5,
  },
];
const arrCart = [];
const cards = document.querySelector(".container-cards");
const search = document.querySelector(".search-product");
const sort = document.querySelector(".sort-price");
const catagory = document.querySelector(".catagory");
const cart = document.querySelector(".icon-cart");
const container = document.querySelector(".container-your-cart");

function renderProducts(list) {
  cards.innerHTML = "";
  list.map((item) => {
    cards.innerHTML += `
  <div class="col-12 col-lg-3 col-md-6">
          <div
            class="card border border-primary rounded-3 overflow-y-hidden p-0"
          >
            <div class="images object-fit-cover w-100">
              <img src="${item.image}" alt="${item.category}" />
            </div>
            <div class="detailes d-flex flex-column justify-content-between p-2">
              <div class="price">
                <p><span class=" fs-4 fw-semibold text-primary-emphasis"></span><span class=" fw-bold text-secondary fs-5">${item.Name}</span></p>
                <p><span class=" fs-4 fw-semibold text-primary-emphasis"></span><span class=" fw-bold text-secondary fs-5">${item.price} EGP</span></p>
              </div>
               ${rate(item.rate)}
               <button class="btn btn-primary" id="${item.id}">Add cart</button>
            </div>
          </div>
        </div>
  `;
  });
  list.forEach((item) => {
    const btn = document.getElementById(item.id);

    btn.addEventListener("click", (e) => {
      cart.innerHTML += `
       <div class="quantaty rounded-circle">${arrCart.length + 1}</div>
      `;
      const product = list.find((el) => {
        return String(el.id) === String(e.target.id);
      });
      if (product) {
        arrCart.push(product);
      }
    });
  });
}

function rate(value) {
  const percent = (value / 5) * 100;
  const star = `<iconify-icon icon="mdi:star"></iconify-icon>`.repeat(5);
  return `
    <div class="stars">
      <div class="stars-gray">${star}</div>
      <div class="stars-gold" style="width:${percent}%">${star}</div>
    </div>`;
}
renderProducts(listItemes);
search.addEventListener("input", () => {
  const text = search.value.trim().toLowerCase();
  const results = listItemes.filter((item) => {
    return item.Name.toLowerCase().includes(text);
  });
  renderProducts(results);
});
sort.addEventListener("change", () => {
  if (sort.value === "low") {
    const sorted = [...listItemes].sort((a, b) => a.price - b.price);
    renderProducts(sorted);
  } else if (sort.value === "high") {
    const sorted2 = [...listItemes].sort((a, b) => b.price - a.price);
    renderProducts(sorted2);
  } else {
    renderProducts(listItemes);
  }
});
catagory.addEventListener("change", () => {
  const classification = listItemes.filter((item) => {
    return (
      catagory.value.toLowerCase() === "all" ||
      catagory.value.toLowerCase() === item.category.toLowerCase()
    );
  });
  renderProducts(classification);
});
cart.addEventListener("click", () => {
  const oldCart = document.querySelector(".your-cart");
  if (oldCart) oldCart.remove();
  container.innerHTML += `
     <div class="your-cart w-50 p-2 rounded-2">
      <div class="title-cart d-flex justify-content-between">
        <div class="quantaty-cart text-black">Your Cart(${arrCart.length})</div>
        <div class="icon-exit text-dark fw-bold">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20px"
            height="20px"
            viewBox="0 0 1024 1024"
          >
            <path d="M0 0h1024v1024H0z" fill="none" />
            <path
              fill="currentColor"
              fill-rule="evenodd"
              d="M799.855 166.312c.023.007.043.018.084.059l57.69 57.69c.041.041.052.06.059.084a.1.1 0 0 1 0 .069c-.007.023-.018.042-.059.083L569.926 512l287.703 287.703c.041.04.052.06.059.083a.12.12 0 0 1 0 .07c-.007.022-.018.042-.059.083l-57.69 57.69c-.041.041-.06.052-.084.059a.1.1 0 0 1-.069 0c-.023-.007-.042-.018-.083-.059L512 569.926L224.297 857.629c-.04.041-.06.052-.083.059a.12.12 0 0 1-.07 0c-.022-.007-.042-.018-.083-.059l-57.69-57.69c-.041-.041-.052-.06-.059-.084a.1.1 0 0 1 0-.069c.007-.023.018-.042.059-.083L454.073 512L166.371 224.297c-.041-.04-.052-.06-.059-.083a.12.12 0 0 1 0-.07c.007-.022.018-.042.059-.083l57.69-57.69c.041-.041.06-.052.084-.059a.1.1 0 0 1 .069 0c.023.007.042.018.083.059L512 454.073l287.703-287.702c.04-.041.06-.052.083-.059a.12.12 0 0 1 .07 0Z"
            />
          </svg>
        </div>
      </div>
    </div>
    `;
  const yourCart = document.querySelector(".your-cart");
  const close = document.querySelector(".icon-exit");
  close.addEventListener("click", () => {
    yourCart.remove();
  });
});
