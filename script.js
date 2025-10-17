// select all  
var input = document.getElementById("input")
var age = document.getElementById("age")
var email = document.getElementById("email")
var gender = document.getElementById("gender")
var course = document.getElementById("course")
var btn = document.getElementById("btn")
var container = document.getElementById("container")



//create element funtion


btn.addEventListener("click", function () {
    var possword = document.getElementById("possword").value
    var maskedPassword = "*".repeat(possword.length);
    var tr = document.createElement("tr");

    tr.innerHTML =

        "<td class='border border-gray-400 p-2'>" + input.value + "</td>" +
        "<td class='border border-gray-400 p-2'>" + age.value + "</td>" +
        "<td class='border border-gray-400 p-2'>" + email.value + "</td>" +
        "<td class='border border-gray-400 p-2'>" + maskedPassword + "</td>" +
        "<td class='border border-gray-400 p-2'>" + (document.querySelector('input[name=\"Gender\"]:checked')?.value || "") + "</td>" +
        "<td class='border border-gray-400 p-2'>" + course.value + "</td>" +
        "<td class='border border-gray-400 p-2'>" + "<button class='bg-red-500 py-1 px-3 rounded text-white ' onclick=" + "deleteitem(event)>Delete</button>" + "</td>"


    container.append(tr)


    
if (input.value === "" || age.value === "" || email.value === "" || maskedPasswordPassword.value === "" || gender === "" || course === "") {
    alert("Some Field is Empty")
    return
  }

  

})

// remove items

function deleteitem(event) {
    const button = event.target;
    const row = button.closest('tr');
    row.remove();
}



