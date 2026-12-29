
let genderInput = document.getElementById("genderInput")
let area = document.getElementById("area")
let salaryInput = document.getElementById("salaryInput")
let submitBtn = document.getElementById("submitBtn")
let massage = document.getElementById("massage")

submitBtn.addEventListener('click',()=> {
   if (genderInput.value =="Male") {
      if (area.value =="Dhaka") {
      if (salaryInput.value >= 100000) {
        massage.innerText ="WOW you are selected..!"
          massage.style.color ="green"
      }
      else{
         massage.innerText ="salary is requred..!"
      }
      }
      else{
         massage.innerText ="Area is Requred to dhaka..!"
         massage.style.color ="red"
      }
   }

    else{
      massage.innerText =" We are looking someone who is male..!"
      massage.style.color ="red"
    }

    if (genderInput.value =="" || area.value =="" || salaryInput.value =="") {
      alert("please Enter all filed..!")
    }
    
  genderInput.value ="";
  area.value ="";
  salaryInput.value ="";
  massage.innerText ="";
})

  






















