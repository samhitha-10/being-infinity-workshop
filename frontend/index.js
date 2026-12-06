
const user = [
    {
        "name": "JOHN DOE",
        "image": "john.png",
        "gender": "MALE"
    },
    {
        "name": "JANE DOE",
        "image": "jane.png",
        "gender": "FEMALE"
    }
];

var curid = 0;

function toggleUser() {
    if (curid == 0)
        curid = 1;
    else
        curid = 0;

    const userName = document.getElementById("Uname");
    userName.innerText = user[curid].name;

    const userImage = document.getElementById("img");
    userImage.src = user[curid].image;

    const userGender = document.getElementById("Ugender");
    userGender.innerText = user[curid].gender;
}

function randomUser() {
    fetch("https://randomuser.me/api")
     .then(function(res) {
        return res.json();
     })
      .then(function(data){

        const userGender = document.getElementById("Ugender");
        userGender.innerText= data.results[0].gender;

        const userName = document.getElementById("Uname");
        userName.innerText= data.results[0].name.first+" "+data.results[0].name.last;

        document.getElementById("img").src= data.results[0].picture.large;
      
    })
}
