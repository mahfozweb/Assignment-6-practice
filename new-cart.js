let total = 0

const amount = document.getElementById("total-calculation").innerText

const spinnerHide = ((status) =>{ 
    if (status == true){
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("cart-container").classList.add("hidden")
    }
    else{
        document.getElementById("cart-container").classList.remove("hidden")
        document.getElementById("spinner").classList.add("hidden")
        
    }
})


const categories = x =>{
const url =  "https://openapi.programming-hero.com/api/categories"
fetch(url)
.then(response => response.json())
.then(data => displayCategories(data.categories)
)
}

const displayCategories = (categoriesName => { 
    console.log(categoriesName);
    
     const categoriesContainer  = document.getElementById("categories-container")
       categoriesContainer.innerHTML ="";
    categoriesName.forEach(name => {    
       const newDiv = document.createElement("div")
       newDiv.innerHTML = `
       <div  class="categories">
       <h1 id="categories-${name.id}" class="lesson-btn cursor-pointer hover:font-bold " onclick="categoriesByLoadCart(${name.id})">${name.category_name}</h1>
      </div>

       `
       categoriesContainer.appendChild(newDiv)


        
    });
    

})

const removeActive = ()=>{ 
    const classRemove = document.querySelectorAll(".lesson-btn")
    classRemove.forEach(cla =>{
        
        cla.classList.remove("active")
    })
}

const categoriesByLoadCart = (id) =>{
      spinnerHide(true)
    const url = `https://openapi.programming-hero.com/api/category/${id}`
      console.log(url);
    fetch(url)
    .then(x => x.json())
    .then(data => {
        removeActive()
        const getCategoryId = document.getElementById(`categories-${id}`)
        getCategoryId.classList.add("active");
        displayLoadCart(data.plants)

    })
}

const loadCart = () =>{
    spinnerHide(true)
    const url = "https://openapi.programming-hero.com/api/plants"
    fetch(url)
    .then(response => response.json())
    .then(data => displayLoadCart(data.plants))
}

/* {
    "id": 1,
    "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
    "name": "Mango Tree",
    "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
    "category": "Fruit Tree",
    "price": 500
} */

const displayLoadCart = ((allPlants) =>{
    console.log(allPlants);
    
    const cartContainer = document.getElementById("cart-container")
    cartContainer.innerHTML =""
    allPlants.forEach(plants =>{
        // console.log(plants);
        
        const newDiv = document.createElement("div")
        newDiv.innerHTML =`
          <div class="leftCart ">
                    <div class="h-[150px]">
                        <img class="h-full w-full object-cover" src="${plants.image}" alt="">
                    </div>
                    <div>
                        <h1>${plants.name}</h1>
                        <p>${plants.description}</p>
                    </div>
                    <div class="flex justify-between items-center">
                        <h1 onclick="loadPlantsDetails(${plants.id})" class="bg-amber-300 my-5">${plants.category}</h1>
                        <h1>${plants.price}</h1>
                    </div>
                    <div>
                        <button onclick="addCart('${plants.name}',${plants.price},${plants.id})" class="bg-gray-200">Add to cart</button>
                    </div>



                </div>
        
        
        `
        cartContainer.append(newDiv)
    
        
    })
    
spinnerHide(false)
})
const loadPlantsDetails = id =>{
    const url = `https://openapi.programming-hero.com/api/plant/${id}`
    fetch(url)
    .then(res => res.json())
    .then(data => displayPlantsDetails(data.plants)
    )

}

// {
//     "id": 1,
//     "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
//     "name": "Mango Tree",
//     "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
//     "category": "Fruit Tree",
//     "price": 500
// }

const displayPlantsDetails = plants =>{
    const cont = document.getElementById("modal_container")
    cont.innerHTML = `
     <div class="leftCart ">
                    <div class="h-[300px]">
                        <img class="h-full w-full object-cover" src="${plants.image}" alt="">
                    </div>
                    <div>
                        <h1>${plants.name}</h1>
                        <p>${plants.description}</p>
                    </div>
                    <div class="flex justify-between items-center">
                        <h1  class="bg-amber-300 my-5">${plants.category}</h1>
                        <h1>${plants.price}</h1>
                    </div>
                   



                </div>
    
    
    
    
    
    
    `
    document.getElementById("plant_modal").showModal()
    
}



const arr = []
const addCart = (name, price, id) =>{
    arr.push({name,price,id})
    total += price
     
    document.getElementById("total-calculation").innerText =total
    
    displayAmount(arr)
    
}

  
const displayAmount = arrays =>{
const amountContainer = document.getElementById("cart_add")
amountContainer.innerHTML =""
    
    arrays.forEach(arr =>{
         const newDiv = document.createElement("div")
    newDiv.innerHTML =`
    <div class="font-bold text-1xl calculation flex justify-between">
                        <h1>${arr.name}</h1>
                        <h1 onclick="removeCart(${arr.price}, ${arr.id})">❌</h1>
                    </div>
                    <div>${arr.price}</div>
    
    
    `
    amountContainer.append(newDiv)
        

    } )
    
   
}

const removeCart = (price, id ) =>{
    total -= price;
      document.getElementById("total-calculation").innerText = total
    const index = arr.findIndex(num => (num.id == id) )
    if(index !== -1){
        arr.splice(index,1 )
    }
    
    
    displayAmount(arr)
}




categories()
loadCart()