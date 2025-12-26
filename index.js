//  function login(){


//  let username=document.getElementById("username").value;
//  let password =document.getElementById("password").value;
//  if(username==="naveen"&& password==="1234567")
//      {
//          window.location.href="tourist.html";


//  }
//  else
//  {
//      document.getElementById("message").innerHTML="Invalid username or password";
    

//  }
//  }
function login() {
    // You can add validation here if needed
    // Example: check if username or password fields are empty
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;
    const message = document.getElementById('message');

    if (username === "naveen" && password === "1234") {
        window.location.href = "tourist.html";
    }else if(username === "sathwik" && password === "12345"){
        window.location.href = "guide.html";

    
    }
    else if(username === "sai" && password === "123456"){
        window.location.href = "lodge.html";

    
    }
    else {
        // Redirect to tourist.html
       
         message.textContent = "Please enter both username and password.";
        message.style.color = "red";
    }
}

  