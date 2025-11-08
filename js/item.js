let backBtn = document.getElementById("backBtn")
let profileBtn = document.getElementById("profileBtn")

let form = document.querySelector("form")

let items = []

let allUser = JSON.parse(localStorage.getItem("allUser"))
let loginUser = JSON.parse(localStorage.getItem("loginUser"))
// console.log(loginUser)
// console.log(allUser)

form.addEventListener("submit", (e) => {
    e.preventDefault()
    let itemNameField = document.getElementById("itemName")
    let famousCityField = document.getElementById("famousCity")
    let imgUrlField = document.getElementById("imgUrl")

    let itemName = itemNameField.value;
    let famouCity = famousCityField.value;
    let imgUrl = imgUrlField.value;

    let item = {
        itemName: itemName,
        imageUrl: imgUrl,
        city: famouCity
    }

    items.push(item)
    localStorage.setItem("allItems", JSON.stringify(items))

    let loginUserName = loginUser[0].userName;
    console.log(loginUserName)

    let newAllUser = allUser.map((eachElem) => {
        if(eachElem.userName === loginUserName) {
            eachElem.items.push(item)
        }
    })
    console.log("newAllUser", newAllUser)

    itemNameField.value = ""
    famousCityField.value = ""
    imgUrlField.value = ""
})