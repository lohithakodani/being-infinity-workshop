//alert("Hello from JS")
const users=[{
    "name":"Jane Doe",
    "gender":"Female",
    "image":"jane.png"
},{
    "name":"John Doe",
    "gender":"Male",
    "image":"john.png"
}
]
var curId=0;
function toggleUser(){
    if (curId==0) curId=1;
    else curId=0;

const userImage=document.getElementById("user-image");
userImage.src=users[curId].image;

const userName=document.getElementById("user-name");
userName.innerHTML=users[curId].name;

const userGender=document.getElementById("user-gender");
userGender.innerHTML=users[curId].gender;
}

function randomUser(){
fetch("https://randomuser.me/api")
.then(function(res){
    return res.json();
})
.then(function(data){
    const userImage=document.getElementById("user-image");
        userImage.src=data.results[0].picture.medium;

    const userName=document.getElementById("user-name");
        userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;

    const userGender=document.getElementById("user-gender");
        userGender.innerHTML=data.results[0].gender;

})

}