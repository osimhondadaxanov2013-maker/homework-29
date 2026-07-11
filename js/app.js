const API_URL = "http://localhost:3000/products";

const productContainer = document.getElementById("pros");
const desProduct = document.getElementById("desProduct");
const price = document.getElementById("price");
const oldPrice = document.getElementById("oldPrice");
const img = document.getElementById("img");
const forMonth = document.getElementById("forMonth");
const star = document.getElementById("star");
const delivery = document.getElementById("delivery");

let currentEditId = null;

async function getProducts() {
  try {
    let res = await fetch(API_URL);
    let data = await res.json();

    productContainer.innerHTML = "";

    data.forEach((pro, index) => {
      const realId = pro.id; // Orqa fondagi o'sha g'alati ID ("GPAAPLOFaPk")
      const displayId = index + 1;
      const proData = JSON.stringify(pro).replace(/"/g, "&quot;");

      productContainer.innerHTML += `
        <div class="pro__box">
          <img width="260px" class="pro__img" src="${pro.img}" alt="${pro.title}" />
          <p class="pro__price">${pro.price} so'm</p>
          <del class="pro__old--price">${pro.oldPrice} so'm</del>
          <p class="pro__for--month">${pro.forMonth} so'm oyiga</p>
          <h2 class="pro__title">${pro.title}</h2>
          <p class="pro__star" style="margin-bottom: 5px">⭐${pro.star} 
            <span class="span">(${pro.sharh} ta sharh)</span>
          </p>
          <button class="btn"><i class="fa-solid fa-shopping-basket"></i> ${pro.whenItComes}</button>
          <button class="btn2" onclick="prepareEdit(${proData})">Edit</button>
          <button class="btn3" style="background-color: red; color: white;" onclick="deletePro(${pro.id})">Delete</button>
        </div>`;
    });
  } catch (error) {
    console.error("Xatoni tug'irla", error);
  }
}

async function handleFormSubmit(event) {
  if (currentEditId) {
    await saveEditPro(currentEditId);
  } else {
    await addPro();
  }
}

async function addPro() {
  try {
    let resGet = await fetch(API_URL);
    let allProducts = await resGet.json();

    const newProduct = {
      id: 11,
      img: img.value,
      title: desProduct.value,
      star: star.value,
      price: price.value,
      forMonth: forMonth.value,
      oldPrice: oldPrice.value,
      sharh: 0,
      whenItComes: delivery.value,
    };

    let res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });
  } catch (error) {
    console.error("Xatooooooooooooo", error);
  }
}

function prepareEdit(pro) {
  currentEditId = pro.id;

  img.value = pro.img;
  desProduct.value = pro.title;
  star.value = pro.star;
  price.value = pro.price;
  forMonth.value = pro.forMonth;
  oldPrice.value = pro.oldPrice;
  whenItComes.value = pro.whenItComes;

  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.innerText = "Save Changes";
}

async function saveEditPro(id) {
  const updatedProduct = {
    img: img.value,
    title: desProduct.value,
    star: star.value,
    price: price.value,
    forMonth: forMonth.value,
    oldPrice: oldPrice.value,
  };

  try {
    let res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProduct),
    });

    if (res.ok) {
      currentEditId = null;
      const submitBtn = document.getElementById("submitBtn");
      if (submitBtn) submitBtn.innerText = "Add Product";

      clearForm();
      getProducts();
    }
  } catch (error) {
    console.error("Xato bor heehehe", error);
  }
}

async function deletePro(id) {
  const confirmDelete = confirm(
    "Haqiqatdan ham bu mahsulotni o'chirmoqchimisiz?",
  );
  if (!confirmDelete) return;

  try {
    let res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      getProducts();
    }
  } catch (error) {
    console.error("Xato hahahaha", error);
  }
}

function clearForm() {
  img.value = "";
  desProduct.value = "";
  star.value = "";
  price.value = "";
  forMonth.value = "";
  oldPrice.value = "";
}

getProducts();
