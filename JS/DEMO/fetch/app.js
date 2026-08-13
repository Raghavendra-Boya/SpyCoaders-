let loadBtn = document.getElementById("loadBtn");
let productsDiv = document.getElementById("products");


loadBtn.addEventListener("click",()=>{
    let id = document.getElementById("productId").value;
    fetch(`https://dummyjson.com/products?sortBy=rating&order=desc`)
    .then((response)=>response.json())
    .then(data=>{
        let products = data.products;
        console.log(products);
        console.log(products);

        let cards = "";

        products.map((product)=>{
            console.log(product.category);
            cards += `
                <div class="border p-3 rounded shadow">
                   
                    <h2>${product.title}</h2>
                    <p>${product.price}</p>
                    <p>${product.rating}</p>

                </div>
            ` 
        })
        productsDiv.innerHTML = cards;
    })
})