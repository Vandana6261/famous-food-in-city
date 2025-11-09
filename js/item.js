let backBtn = document.getElementById("backBtn")
let profileBtn = document.getElementById("profileBtn")

let form = document.querySelector("form")


let allUser = JSON.parse(localStorage.getItem("allUser"))
let loginUser = JSON.parse(localStorage.getItem("loginUser"))
let allItems = JSON.parse(localStorage.getItem("allItems")) || []
console.log(loginUser)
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

    // items.push(item)
    allItems.push(item)
    // console.log(allItems)
    localStorage.setItem("allItems", JSON.stringify(allItems))

    let loginUserName = loginUser[0].userName;
    // console.log(loginUserName)
    console.log(loginUser[0].userName)

    loginUser[0].items.push(item)
    localStorage.setItem("loginUser", JSON.stringify(loginUser))
    
    let newAllUser = allUser.map((eachElem) => {
        if(eachElem.userName === loginUserName) {
            let newItems = [...eachElem.items]
            newItems.push(item)
            return {...eachElem, items: newItems}
            // eachElem.items.push(item)
        }
        return eachElem;
    })
    
    localStorage.setItem("allUser", JSON.stringify(newAllUser))
    allUser = JSON.parse(localStorage.getItem("allUser"))

    itemNameField.value = ""
    famousCityField.value = ""
    imgUrlField.value = ""
})

backBtn.addEventListener("click", () => {
    window.location.href = "./main.html"
})


profileBtn.addEventListener("click", () => {
    window.location.href = "./profile.html"
})