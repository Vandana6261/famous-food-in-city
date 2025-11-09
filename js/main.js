let input = document.getElementById("foodName");
let button = document.querySelector("button");
let main = document.getElementById("allFoodDiv");

let profileBtn = document.getElementById("profileBtn")
let addItem = document.getElementById("addItem")

// let foodItemDiv = document.createElement("div");
// let foodImg = document.createElement("div");
// let img = document.createElement("img");
// let foodDetails = document.createElement("div");
// let itemName = document.createElement("p");
// let famouCity = document.createElement("p");

// foodItemDiv.classList.add("foodItem")
// foodImg.classList.add("foodImg")
// foodDetails.classList.add("foodDetails")

// let allItems = [
//   {
//     itemName: "Poha",
//     imageUrl:
//       "https://media.istockphoto.com/id/670526200/photo/poha-indian-snacks.jpg?s=612x612&w=0&k=20&c=iEVKSfRzmcHxPIz1fKQBNzmcRpLbseh5vjXaRVckRZA=",
//     city: "Indore",
//   },
//   {
//     itemName: "Vada Pav",
//     imageUrl:
//       "https://media.istockphoto.com/id/670526200/photo/poha-indian-snacks.jpg?s=612x612&w=0&k=20&c=iEVKSfRzmcHxPIz1fKQBNzmcRpLbseh5vjXaRVckRZA=",
//     city: "Mumbai",
//   },
//   {
//     itemName: "Jalebi",
//     imageUrl:
//       "https://media.istockphoto.com/id/670526200/photo/poha-indian-snacks.jpg?s=612x612&w=0&k=20&c=iEVKSfRzmcHxPIz1fKQBNzmcRpLbseh5vjXaRVckRZA=",
//     city: "Delhi",
//   },
// ];

allItems = JSON.parse(localStorage.getItem("allItems")) || []


let displayFood = (arr) => {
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
    main.appendChild(foodItemDiv);
  });
};


button.addEventListener("click", (e) => {
  let inputText = input.value;
  console.log(inputText);
  console.log("Search btn is clicked");
  let newArr = [];
  if (inputText) {
    newArr = allItems.filter((eachItem) => eachItem.city == inputText);
    if(newArr.length == 0) {
        alert("City not found")
    }
  }
  console.log(newArr);
  if (newArr.length > 0) {
    main.innerHTML = "";
    displayFood(newArr);
  } else {
    main.innerHTML = "";
    displayFood(allItems);
  }
  input.value = "";
});


addItem.addEventListener("click", () => {
    window.location.href = "./item.html"
})

profileBtn.addEventListener("click", () => {
    window.location.href = "./profile.html"
})

displayFood(allItems);



let loginUser = JSON.parse(localStorage.getItem("loginUser"))
console.log(loginUser)
