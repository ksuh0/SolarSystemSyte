function showPage(id){

var pages=document.getElementsByClassName("page");

var i=0;
while(i<pages.length){
pages[i].classList.remove("active");
i=i+1;
}

document.getElementById(id).classList.add("active");
}