// CALCULATOR PROGRAM

const display = document.getElementById("display");

const clickSound = new Audio('beep.mp3');

function appendToDisplay(input){
	
	clickSound.currentTime = 0;
	clickSound.play().catch(error => {
		// Handles browsers that block auto-play until the user interacts with the page
		console.log("Audio play blocked or failed:", error);
	});

	if (display.value === "Syntax Error") {
		display.value = "";
	}
	display.value += input;
}

function clearDisplay(){
	clickSound.currentTime = 0;
	clickSound.play();
	display.value = "";
}

function deleteLast(){
	clickSound.currentTime = 0;
	clickSound.play();

	if (display.value === "Syntax Error") {
		display.value = "";
		return;
	}
	display.value = display.value.slice(0, -1);
}

function calculate(){

	clickSound.currentTime = 0;
	clickSound.play();
	
	try{
	display.value = eval(display.value);
	}
	catch(error){
		display.value = "Syntax Error"
	}
}

function startDeleteHold() {
	isLongPress = false;
	
	
	holdTimer = setTimeout(() => {
		isLongPress = true;
		clearDisplay(); 
	}, 500);
}

function cancelDeleteHold() {
	
	clearTimeout(holdTimer);
	
	
	if (!isLongPress) {
		deleteLast();
	}
}
