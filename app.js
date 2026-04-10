const form = document.getElementById("productForm");
const table = document.getElementById("productTable");

// ✅ FETCH API ambil 10 data
fetch("https://dummyjson.com/products?limit=10")
    .then(res => res.json())
    .then(data => {
        data.products.forEach(product => {
            addRow(product.title, product.category, product.price);
        });
    })
    .catch(err => console.log(err));

// tambah row function
function addRow(nama, kategori, harga) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${nama}</td>
        <td>${kategori}</td>
        <td>${harga}</td>
        <td><button class="delete-btn">Hapus</button></td>
    `;

    // delete function
    row.querySelector(".delete-btn").addEventListener("click", () => {
        row.remove();
    });

    table.appendChild(row);
}

// tambah dari form
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const kategori = document.getElementById("kategori").value;
    const harga = document.getElementById("harga").value;

    addRow(nama, kategori, harga);

    form.reset();
});