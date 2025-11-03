  /* Place your JavaScript in this file */
// Program name: script.js
// Author: Si John Van
// Date created: 2024-09-25
// Date Modified: 2024-09-25
// Version: 1.0
// Description: This file provides dynamic information such as date, time, password validation, and slider range bar. Furthermore, this java file validates user entered information on the fly - password ... date of birth.   -->


function updateDateTime() {                                      // DYNAMIC DATE AND TIME // 
    const now = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true
    }

    const formattedDateTime = now.toLocaleString(undefined, options);
    document.getElementById("datetime").textContent = "Today's date is: " + formattedDateTime;

}

updateDateTime();

setInterval(updateDateTime, 1000);

window.onload = function() {

document.getElementById("password").addEventListener("input", verifyPassword);
document.getElementById("verifyPassword").addEventListener("input", verifyPassword);
}


function verifyPassword() {                                      // PASSWORD VALIDATION // 
  let password = document.getElementById("password").value;
  let checkPassword = document.getElementById("verifyPassword").value;
  let message = "";

  if(password === "" && checkPassword === "") {
    document.getElementById("passwordMessage").textContent = "";
    return;
  }
  
  else if(password !== checkPassword) {
    message = "Passwords do not match.";
  }
  else if (!containsNumber(password)) {
    message = "Password must contain at least one number";
  }
  else if(!containsUppercase(password)) {
    message = "Password must contain at least one uppercase character.";
  }
  else if(containsForbidden(password)) {
    message = "Password should exclude special characters !@#$%^";
  }
  else {
    message = "Password is valid";
    color = "green";
  }
  let messageSpan = document.getElementById("passwordMessage");
  messageSpan.textContent = message;
  messageSpan.style.color = color;
 }

 function containsNumber(password) {
  for (let i=0; i < password.length; i++) {
    if(password[i] >= '0' && password[i] <= '9') return true;
  }
  return false;
 }

 function containsUppercase(password) {
  for (let i=0; i < password.length; i++) {
    if(password[i] >= 'A' && password[i] <= 'Z') return true;
  }
  return false;
}

 function containsForbidden(password) {
  forbidden = "!@#$%^&";
  for (let i=0; i < password.length; i++) {
    if(forbidden.indexOf(password[i]) !== -1) return true;
  }
  return false;
}

function containsUser(password) {
  let username = document.getElementById("userName").value.toLowerCase();
  let firstname = document.getElementById("firstName").value.toLowerCase();
  let lastName = document.getElementById("lastName").value.toLowerCase();
  
  if(password.includes(username)) return true;

  if(password.includes(firstname)) return true;

  if (password.includes(lastName)) return true; 

  return false; 
}


function emailCheck() {                                         // EMAIL VALIDATION //                        
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const emailValue = emailInput.value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(emailValue === "") {
    emailError.textContent = "Email is required";
  } else if(!emailPattern.test(emailValue)) {
    emailError.textContent = "Please enter a valid email.";
  } else  {
    emailError.textContent = "Email is valid";
    emailError.style.color = "green";
  }
  }
  
function phoneCheck() {                                         // PHONE VALIDATION //   
  const phoneInput = document.getElementById("homePhone");
  const phoneError = document.getElementById("phoneError");
  const phoneValue = phoneInput.value;
  const phonePattern = /^(\(?\d{3}\)?[- ]?)?\d{3}[- ]?\d{4}$/;

  if(phoneValue === "") {
    phoneError.textContent = "Phone number is required";
  } else if(!phonePattern.test(phoneValue)) {
    phoneError.textContent = "Please enter a valid phone number";
  } else  {
    phoneError.textContent = "Phone number is valid";
    phoneError.style.color = "green";
  }
  }
  
function dobCheck() {                                                        // DOB VALIDATION //
  const dobInput = document.getElementById("dob");
  const birthdayMsg = document.getElementById("birthdayMsg");
  
  const today = new Date().toISOString().split("T")[0];
  const minDate = dobInput.min;
  dobInput.max = today;

  dobInput.addEventListener("blur", function() {
    if(this.value > today) {
      birthdayMsg.textContent = "Date can't be in the future.";
      dobInput.value= "";
    } else if (dobInput.value < minDate) {
      birthdayMsg.textContent = "Enter a valid dob (can't be before 01-01-1910.";
      dobInput.textContent = "";
    } else {}
    });
}

  function addressCheck() {                                         // ADDRESS VALIDATION //   
  const addressInput = document.getElementById("address1");
  const addressError = document.getElementById("addressError");
  const addressValue = addressInput.value;

  if(addressValue === "") {
    addressError.textContent = "Missing valid address";
    addressError.style.color = "red";
  } else if(addressValue.length < 6) {
    addressError.textContent = "Please enter a valid address";
    addressError.style.color = "red";
  } else  {
    addressError.textContent = "Address is valid";
    addressError.style.color = "green";
  }
  }

  function zipCheck() {                                           // ZIP VALIDATION // 
    const zipInput = document.getElementById("zip");
    const zipError = document.getElementById("zipError");
    const zipValue = zipInput.value.trim();

    if(zipValue === "") {
      zipError.textContent = "Missing ZIP Code";
      zipError.style.color = "red";
    } else if(!/^\d{5}(-\d{4})?$/.test(zipValue)) {
      zipError.textContent = "Please enter valid ZIP code";
    } else {
      zipError.textContent = "Zip code is valid";
      zipError.style.color = "green";
    }
    
  }
  
const slider = document.getElementById("mood");                 // DYNAMIC MOOD SLIDER //  
const output = document.getElementById("moodDisplay");
const moodLabels = ["Uncomfortable", "Sick", "Unwell", "Neutral", "Can be a bit better", "Ok", "Adequate"];

  slider.oninput = function() {
    output.style.visibility = "visible";
    output.innerHTML = moodLabels[this.value];
  }



function review() {                                           // REVIEW REDISPLAY FORM // 
  let formcontents = document.getElementById("signup");
  let formoutput;
  let datatype;

  formoutput = "<table class='output'><th>Dataname</th><th>Type</th><th>Value</th>";
  for(let i=0; i < formcontents.length; i++) {

  datatype = formcontents.elements[i].type;
    switch(datatype) {
      case "checkbox":
      if(formcontents.elements[i].checked) {
        formoutput += "<tr><td align='right'>"+formcontents.elements[i].name+"</td>";
        formoutput +=  "<td align='right'>"+ datatype + "</td>";
        formoutput += "<td class='outputdata'>Checked</td></tr>";
      }
      break;

      case "radio":
         if(formcontents.elements[i].checked) {
          formoutput +="<tr><td align='right'>"+formcontents.elements[i].name+"</td>";
          formoutput += "<td align='right'>"+ datatype + "</td>";
          formoutput += "<td class='outputdata'>"+ formcontents.elements[i].value+"</td></tr>";
         }
         break;
         case "button": case "submit": case "reset":
         break;

         default:
          formoutput += "<tr><td align='right'>"+formcontents.elements[i].name+"</td>";
          formoutput += "<td align='right'>"+ datatype + "</td>";
          formoutput += "<td class='outputdata'>"+ formcontents.elements[i].value+"</td></tr>";
      }


  }
  formoutput += "</table>";
  document.getElementById("review").innerHTML = formoutput +"</table>";
}






