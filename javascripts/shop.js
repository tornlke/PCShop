const computerCase = document.querySelector("#computer-case");
const CPU = document.querySelector("#CPU");
const HDD = document.querySelector("#HDD");
const motherboard = document.querySelector("#motherboard");
const powerSupply = document.querySelector("#power-supply");
const RAM = document.querySelector("#RAM");
const videoCard = document.querySelector("#video-card");

const blackBox = document.querySelector("#black-box");
const BlueBox = document.querySelector("#blue-box");
const RedBox = document.querySelector("#red-box");

const shopProducts = document.querySelector("#shop-products");

const filters = [];

function addFilters(){
    if(filters.length == 0){
        loadProducts("#shop-products", "/data/products.json", 0, 0);
    }
    else{
        filters.forEach(element => {
            loadProducts("#shop-products", "/data/products.json", 0, element);
        });
    }
}

computerCase.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Computer Case";
    cs.className = "filter-tag";
    cs.id = "compID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("Computer case");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#compID");
    cs.remove();
    const index = filters.indexOf("Computer case");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

CPU.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cpu = document.createElement("span");
    cpu.textContent = "CPU";
    cpu.className = "filter-tag";
    cpu.id = "CPUID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cpu.appendChild(icon);
    container.appendChild(cpu);
    filters.push("CPU");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cpu = container.querySelector("#CPUID");
    cpu.remove();
    const index = filters.indexOf("CPU");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

HDD.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const hdd = document.createElement("span");
    hdd.textContent = "HDD";
    hdd.className = "filter-tag";
    hdd.id = "HDDID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    hdd.appendChild(icon);
    container.appendChild(hdd);
    filters.push("HDD");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const hdd = container.querySelector("#HDDID");
    hdd.remove();
    const index = filters.indexOf("HDD");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

motherboard.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Motherboard";
    cs.className = "filter-tag";
    cs.id = "MBID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("Motherboard");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#MBID");
    cs.remove();
    const index = filters.indexOf("Motherboard");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

powerSupply.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Power Supply";
    cs.className = "filter-tag";
    cs.id = "PSID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("Power supply");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#PSID");
    cs.remove();
    const index = filters.indexOf("Power supply");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

RAM.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "RAM";
    cs.className = "filter-tag";
    cs.id = "RAMID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("RAM");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#RAMID");
    cs.remove();
    const index = filters.indexOf("RAM");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

videoCard.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Video Card";
    cs.className = "filter-tag";
    cs.id = "VCID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("Video card");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#VCID");
    cs.remove();
    const index = filters.indexOf("Video card");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

blackBox.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Black";
    cs.className = "filter-tag";
    cs.id = "blackID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("black");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#blackID");
    cs.remove();
    const index = filters.indexOf("black");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

BlueBox.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Blue";
    cs.className = "filter-tag";
    cs.id = "blueID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("blue");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#blueID");
    cs.remove();
    const index = filters.indexOf("blue");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});

RedBox.addEventListener("change", (event) => {
    const container = document.querySelector("#active-filters");
  if (event.target.checked) {
    const cs = document.createElement("span");
    cs.textContent = "Red";
    cs.className = "filter-tag";
    cs.id = "redID";
    const icon = document.createElement("i");
    icon.className = "bi bi-x";
    cs.appendChild(icon);
    container.appendChild(cs);
    filters.push("red");
    shopProducts.replaceChildren();
    addFilters();
  } else {
    const cs = container.querySelector("#redID");
    cs.remove();
    const index = filters.indexOf("red");
    if (index !== -1) {
        filters.splice(index, 1);
    }
    shopProducts.replaceChildren();
    addFilters();
  }
});


