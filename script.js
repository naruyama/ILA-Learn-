let progress =
Number(localStorage.getItem("progress")) || 20;



update();



function showPage(page){


document.querySelectorAll(".screen")
.forEach(x=>{

x.classList.remove("active");

});


document
.getElementById(page)
.classList.add("active");


}





function enroll(course){


document.getElementById("status")
.innerHTML =
"✅ Enrolled: "+course;


addProgress(10);


}





function finishLesson(){


addProgress(20);


alert("Lesson Completed!");

}




function answer(correct){


if(correct){

document.getElementById("result")
.innerHTML="✅ Correct!";

addProgress(20);


}

else{


document.getElementById("result")
.innerHTML="❌ Try Again";


}



}





function addProgress(value){


progress += value;


if(progress>100)
progress=100;


update();


}





function update(){


localStorage.setItem(
"progress",
progress
);



document.getElementById("progressBar")
.value=progress;



document.getElementById("progressText")
.innerHTML=
progress+"% Completed";



document.getElementById("profileProgress")
.innerHTML=
progress+"%";


}





function resetApp(){


progress=20;


update();


alert("Progress Reset");


}