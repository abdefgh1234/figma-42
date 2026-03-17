const categories = document.querySelector("#categories");
const first_cards = document.querySelector("#first_cards");
const second_cards = document.querySelector("#second_cards");
const third_cards = document.querySelector("#third_cards")
const category_cards = document.querySelector("#category_cards");
const view_all_btn = document.querySelector("#view_all_btn")
const filter_btn = document.querySelector("#filter_btn")




const API = "https://dummyjson.com";









function getCategories(){
    fetch (API + "/products/categories", {
        method: "GET",
        "Content-Type": "application.json",
    })
    .then((res)=> res.json())
    .then((data) => {
        console.log("DATA :", data);
        for (let i = 0; i < data.length; i++) {
            const p =document.createElement("p");
            p.innerText = data[i].name;
            categories.appendChild(p)
       
        }
         
         
        
    })


}



function categorys_cards(){
    fetch (API + "/products/categories", {
        method: "GET",
        "Content-Type": "application.json",
    })
    .then((res)=> res.json())
    .then((data) => {
        console.log("DATA :", data);
        for (let i = 0; i < data.length; i++) {
           category_cards.innerHTML += `
            <div class="card_category">
               
                <button id="${data[i].slug}" onclick=getProducts4("${data[i].url}") >${data[i].name}</button>
            </div>
            `
       
        }
        
         
         
        
    })


}
function getProducts4(url){
    second_cards.innerHTML="";
     fetch (url, {
        method: "GET",
        "Content-Type": "application.json",
    })
    .then((res)=> res.json())
    .then((data) => {
        console.log("DATA :", data);
                let products = data.products;

   for (let i = 0; i < products.length; i++) {
            second_cards.innerHTML += `
            <div class="card">
                <img src="${data.products[i].images[0]}" alt="" />
                <br />
                <strong>${data.products[i].price}</strong>
                <h1>${data.products[i].title}</h1>
            </div>
            `
        }
    })


}






// function getProducts(){
//     fetch (API + "/products", {
        // method: "GET",
        // "Content-Type": "application.json",
//     })
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);
//           let products = data.products;
//           for (let i = 0; i < data.limit; i++) {
//         first_cards.innerHTML += `
//           <div class="card">
//           <img src="${products[i].images[0]}" alt="" />
//           <br />
//           <strong>${products[i].name}</strong>
//           <h1>${products.title}</h1>
         
//           </div>
//           `;
//           }
         
         
        
//     })


// }







function getProducts(){
    fetch(API + "/products")
    
    .then((res)=> res.json())
    .then((data) => {
        console.log("DATA :", data);

        let products = data.products;

        for (let i = 0; i < products.length; i++) {
            first_cards.innerHTML += `
            <div class="card">
                <img src="${products[i].images[0]}" alt="" />
                <br />
                <strong>${products[i].price}</strong>
                <h1>${products[i].title}</h1>
            </div>
            `
        }
    })
}



// function getProducts2(){
//     fetch(API + "/products")
    
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);

//         let products = data.products;

//         for (let i = 0; i < products.length; i++) {
//             second_cards.innerHTML += `
//             <div class="card">
//                 <img src="${products[i].images[0]}" alt="" />
//                 <br />
//                 <strong>${products[i].price}</strong>
//                 <h1>${products[i].title}</h1>
//             </div>
//             `
//         }
//     })
// }







function getProducts3(){
    fetch(API + "/products")
    
    .then((res)=> res.json())
    .then((data) => {
        console.log("DATA :", data);

        let products = data.products;

        for (let i = 0; i < products.length; i++) {
            third_cards.innerHTML += `
            <div class="card">
                <img src="${products[i].images[0]}" alt="" />
                <br />
                <strong>${products[i].price}</strong>
                <h1>${products[i].title}</h1>
            </div>
            
            `

            
        }
        view_all_btn.innerHTML +=`
               <a href="wishlist/wishlist.html">
               <button>
               View All Products 
            </button>
            </a>
            `
        

    })
}








function init (){
getCategories()
getProducts()
// getProducts2()
getProducts3()
categorys_cards()
}
init();






