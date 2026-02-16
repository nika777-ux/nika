const API_URL = "https://698cc01021a248a273628042.mockapi.io/";
const container = document.querySelector(".container");

let data = [];

async function getPricelist() {
  try {
    const resp = await fetch(`${API_URL}pricelist`);
    data = await resp.json();
    generate(data);
  } catch (error) {
    console.error(error);
  }
}

getPricelist();

function generate(arr) {
  container.innerHTML = ""; 

  arr.forEach((pricelist) => {
    container.innerHTML += `
        <div>
            <h2>${pricelist.Name}</h2>
            <p>⏱ ${pricelist.Time} mins</p>
            <p>$ ${pricelist.Price}</p>
        </div>
    `;
  });
}
