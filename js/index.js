let loginBtn = document.getElementById("login-btn");
let signBtn = document.getElementById("sign-up-btn");
let loginForm = document.getElementById("login-form");
let signupForm = document.getElementById("sign-up-form");

let allUser = [];
let loginUser = []
window.addEventListener("load", () => {
  allUser = JSON.parse(localStorage.getItem("allUser")) || [];
});


// kya email pehle se kisi aur user ka to nhi hai 
let userExist = (email) => {
  return allUser.some((eachElem) => {
    return email == eachElem.email;
  });
};
// kya kisi aur user ne ye userName use to nhi kiya
let userNameExists = (userName) => {
  return allUser.some((eachElem) => {
    return userName == eachElem.userName;
  });
};

let passwordCorrect = (password) => {
  return allUser.some((eachElem) => {
    return password == eachElem.password;
  });
};

loginBtn.addEventListener("click", () => {
  // console.log("btn is clicked");
  signupForm.style.top = "-500%";
  signupForm.style.position = "absolute";
  loginForm.style.top = "0%";
  loginForm.style.position = "relative";
});

signBtn.addEventListener("click", () => {
  // console.log("sign up clicked");
  loginForm.style.position = "absolute";
  loginForm.style.top = "-500%";
  signupForm.style.top = "0%";
  signupForm.style.position = "relative";
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("form submitted");
  let nameField = document.getElementById("name");
  let userNameField = document.getElementById("userName");
  let emailField = document.getElementById("email");
  let passwordField = document.getElementById("password");
  let confirmPasswordField = document.getElementById("confirmPassword");

  let name = nameField.value;
  let userName = userNameField.value;
  let email = emailField.value;
  let password = passwordField.value;
  let confirmPassword = confirmPasswordField.value;

  if (password !== confirmPassword) alert("Passwords are don't same");
  else {
    let userObj = {
      name: name,
      userName: userName,
      email: email,
      password: password,
      items: [],
    };


    // console.log(userExist());
    if (userExist(email)) {
      alert("This user email already exists please login");
    } else if (userNameExists(userName)) {
      alert("Please change the userName, It's taken by someoneElse");
    } else {
      allUser.push(userObj);
      localStorage.setItem("allUser", JSON.stringify(allUser));
      // loginUser[0] = loginUserObject;
      // localStorage.setItem("loginUser", JSON.stringify(loginUser))

      loginUser[0] = userObj
      localStorage.setItem("loginUser", JSON.stringify(loginUser))
      
      window.location.href = "./main.html"


      nameField.value = "";
      userNameField.value = "";
      emailField.value = "";
      passwordField.value = "";
      confirmPasswordField.value = "";
    }
  }
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault()
  let userNameField = document.getElementById("loginUserName");
  let passwordField = document.getElementById("loginUserPassword");

  let userName = userNameField.value;
  let password = passwordField.value;

  if(!userNameExists(userName)) {
    alert("This userName doesn't exists")
  } else if(!passwordCorrect(password)) {
    alert("UserName doesn't match")
  } else {
    let loginUserObject = allUser.filter((eachUser) => {
      return eachUser.userName == userName
    })
    console.log("loginUserObject : ", loginUserObject)
    loginUser[0] = loginUserObject[0]
    localStorage.setItem("loginUser", JSON.stringify(loginUser))
    console.log("Login successfull")
    window.location.href = "./main.html"
    userNameField.value = "";
    passwordField.value = "";

  }
})
