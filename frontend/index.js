//alert("Hello from Js");
var user = [
    {
        "name" : "John Snow",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "name" : "Jane Snow",
        "gender" : "Female",
        "image" : "jane.png"
    }

];
var curId =0;
function toggleUser() {
    curId = 1 - curId;

    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");

    userName.innerHTML = user[curId].name;
    userGender.innerHTML = user[curId].gender;
    userImage.src = user[curId].image;
}
function randomUser() {
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");
        var userImage = document.getElementById("user-image");

        userName.innerHTML = data.results[0].name.first 
                            + " " + data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
        userImage.src = data.results[0].picture.large;
    })
    .catch(function(err){
        console.log("Error occurred: " + err);
    });
}