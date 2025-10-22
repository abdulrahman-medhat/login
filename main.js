var InputName = document.getElementById("InputName");
var InputEmail = document.getElementById("InputEmail");
var InputPassword = document.getElementById("InputPassword");
var loginButton = document.getElementById("loginButton");
var singButton = document.getElementById("singButton");
var welcomeMessage = document.getElementById("welcomeMessage");

var allInputs = JSON.parse(localStorage.getItem("allInputs")) || [];

if (singButton) {
  singButton.addEventListener("click", function () {
    add();
    window.location.href = "login.html";
  });
}



function add() {
    var input = {
        name:InputName.value,
        email:InputEmail.value,
        password: InputPassword.value,
    };
    allInputs.push(input);
    localStorage.setItem("allInputs", JSON.stringify(allInputs));
    
}



if (loginButton) {
   loginButton.addEventListener("click", function gohome() {
       check();
       
   });
}


 
function check() {
 
  

  for (var i = 0; i < allInputs.length; i++) {


    if (InputEmail.value == allInputs[i].email && 
        InputPassword.value == allInputs[i].password) {
      window.location.href = "home.html";
     
    }
  }
  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    text: 'error email or password!',
  });
}

if (welcomeMessage) {
  var nameUser = localStorage.getItem("nameUser");
  if (nameUser) {
    welcomeMessage.innerHTML = `Hello <span class="text-success">${nameUser}</span> `;
  } else {
    window.location.href = "login.html";
  }
}
function logout() {
  window.location.href = "login.html";
}