

// next button functionality
const next=document.querySelector('.next-btn');

next.addEventListener('click',()=>{
  
  
progressForward();
updateButtonState();

});

//prev functionality

const prev=document.querySelector('.prev-btn');

prev.addEventListener('click',()=>{ 
    progressBackward();
    updateButtonState();
})



function progressForward(){
    const activeBallsCount = document.querySelectorAll('.ball.active').length;
  const ballNumber = activeBallsCount + 1; // Calculate the next ball number to activate
  if (activeBallsCount < 4) {
  document.querySelector(`.ball${ballNumber}`).classList.add('active');    //activate ball
  document.querySelector(`.line${ballNumber}`).classList.add('active');  //activate line
  }
}
function progressBackward(){
  const activeBallsCount = document.querySelectorAll('.ball.active').length;
  const ballNumber = activeBallsCount; // Calculate the current ball number to deactivate
  if (activeBallsCount > 1) {
    document.querySelector(`.ball${ballNumber}`).classList.remove('active');   // deactivate ball
    document.querySelector(`.line${ballNumber}`).classList.remove('active'); // deactivate line
  }
}



function updateButtonState(){
   const activeBallsCount = document.querySelectorAll('.ball.active').length; // Get the count of active balls
   
   if (activeBallsCount === 1) {         //disable prev if only 1 ball is active
    prev.classList.remove('active');
    prev.disabled = true;
  }
  else{
    prev.classList.add('active');        //enable prev if more is active
    prev.disabled = false;
  }

  if (activeBallsCount === 4) {          // disable next if all 4 balls are active
    next.classList.remove('active');
    next.disabled = true;
  }
    else{   
    next.classList.add('active');       // enable next if not all 4 balls are active
    next.disabled = false;
  }
}