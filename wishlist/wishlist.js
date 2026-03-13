const cards= document.querySelector("#cards");
const filter_btn = document.querySelector("#filter_btn")

const API = "https://dummyjson.com";

// function cards_filter(){
//     fetch (API + "/products/categories", {
//         method: "GET",
//         "Content-Type": "application.json",
//     })
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);
   
//            category_cards.innerHTML += `
//             <div class="cards">
               
//                 <button id="filter_btn" onclick=filter_btn_func("${data[i].name}") >Filter</button>
//             </div>
//             `
       
      
        
         
         
        
//     })


// }


// function filter_btn_func(url){
//     // filter_btn.innerHTML="";
//      fetch (url, {
//         method: "GET",
//         "Content-Type": "application.json",
//     })
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);

                


//             // filter_btn.innerHTML += `
//             // <div class="card">
//             //     <h1>hello</h1>
//             // </div>
//             // `
        
//     })


// }


function cards_filter(){
    fetch (API + "/products", {
        method: "GET",
        "Content-Type": "application.json",
    })
    .then((res)=> res.json())
    .then((data) => {
        console.log("DATA :", data);

           cards.innerHTML += `
            <div class="cards">
               
                <button  onclick=filter_btn_func() ></button>
            </div>
            `
       
        
        
         
         
        
    })


}




// function filter_btn_func(url){
//      fetch (url, {
//         method: "GET",
//         "Content-Type": "application.json",
//     })
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);
//                 let products = data.products;

//    for (let i = 0; i < products.length; i++) {
//             second_cards.innerHTML += `
//             <div class="card">
//                 <img src="${data.products[i].images[0]}" alt="" />
//                 <br />
//                 <strong>${data.products[i].price}</strong>
//                 <h1>${data.products[i].title}</h1>
//             </div>
//             `
//         }
//     })


// }



// function filter_btn_func(){
//         fetch (API + "/products/categories", {
//         method: "GET",
//         "Content-Type": "application.json",
//     })
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);

//            let products = data.products;

//    for (let i = 0; i < data.length; i++) {
//             filter_btn.innerHTML += `
//             <div class="card">
                
//               <a href="#" id="${data[i].slug}" onclick=filtered_products=("${data[i].slug}")>${data[i].name}</a>
               
//             </div>
//             `
//         }

//            })
// }





function filter_btn_func(){
    fetch(API + "/products/categories")
    .then((res)=> res.json())
    .then((data) => {

        filter_btn.innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            filter_btn.innerHTML += `
            <div class="card">
              <a href="#" onclick="filtered_products('${data[i].slug}')">
                ${data[i].name}
              </a>
            </div>
            `
        }

    })
}


// function filtered_products(url){
//     // cards.innerHTML="";
//         fetch (url , {
//         method: "GET",
//         "Content-Type": "application.json",
//     })
//     .then((res)=> res.json())
//     .then((data) => {
//         console.log("DATA :", data);

//            let products = data.products;

//    for (let i = 0; i < data.length; i++) {
//             cards.innerHTML += `
//             <div class="card">
//                 <img src="${data.products[i].images[0]}" alt="">
//                 <span>${data.products[i].price}</span>
//                 <h5>${data.products[i].title}</h5>
//             </div>
//             `
//         }

//            })
// }

function filtered_products(category){

    cards.innerHTML += ""

    fetch(API + "/products/category/" + category)
    .then((res)=> res.json())
    .then((data) => {

        let products = data.products;

        for (let i = 0; i < data.products.length; i++) {
            cards.innerHTML += `
            <div class="wishlist">
                <img class="card_img" src="${data.products[i].images[0]}" alt="">
                <span>${data.products[i].price}</span>
                <h5>${data.products[i].title}</h5>
            </div>
          `  
        }

    })
}








function init(){
    filtered_products()
    filter_btn_func()
    cards_filter()
}
init()