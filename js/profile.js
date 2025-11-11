let backBtn = document.getElementById("backBtn")
let addItem = document.getElementById("addItem")
let names = document.getElementById("name")
let userName = document.getElementById("userName")
let email = document.getElementById("email")
let span1 = document.createElement("span")
let span2 = document.createElement("span")
let span3 = document.createElement("span")
let allFoodDiv = document.getElementById("allFoodDiv")
let logoutBtn = document.getElementById("logout")



let loginUser = JSON.parse(localStorage.getItem("loginUser"))

let items = loginUser[0].items

addItem.addEventListener("click", () => {
    window.location.href = "./item.html"
})

backBtn.addEventListener("click", () => {
    window.location.href = "./main.html"
})

logoutBtn.addEventListener("click", () => {
    localStorage.setItem("loginUser", [])
    window.location.href = "./index.html"
})


span1.textContent = loginUser[0].name
names.appendChild(span1)

span2.textContent = loginUser[0].userName
userName.appendChild(span2)


span3.textContent = loginUser[0].email
email.appendChild(span3)


let displayFood = (arr) => {
    if(arr.length > 0) {

        arr.forEach((eachItem, index) => {
          let foodItemDiv = document.createElement("div");
          let foodImg = document.createElement("div");
          let img = document.createElement("img");
          let foodDetails = document.createElement("div");
          let itemName = document.createElement("p");
          let famouCity = document.createElement("p");
      
          foodItemDiv.classList.add("foodItem");
          foodImg.classList.add("foodImg");
          foodDetails.classList.add("foodDetails");
      
          img.src = eachItem.imageUrl;
          itemName.textContent = eachItem.itemName;
          famouCity.textContent = eachItem.city;
      
          foodImg.appendChild(img);
      
          foodItemDiv.appendChild(foodImg);
      
          foodDetails.appendChild(itemName);
          foodDetails.appendChild(famouCity);
      
          foodItemDiv.appendChild(foodDetails);
          allFoodDiv.appendChild(foodItemDiv);
        });
    } else {
        let p = document.createElement("p")
        p.style.fontSize = "25px"

        p.textContent = "OOPs!, No item added by you"
        allFoodDiv.appendChild(p)
    }
};


displayFood(items)