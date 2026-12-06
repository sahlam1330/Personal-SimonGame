//2. create a new array for the colors
var buttonColors = ["red", "blue", "green", "yellow"]; 

//2. create an empty array for the game pattern
var gamePattern= [];

//4. create a new empty array to hold the contents of color picked by users
var userClickedPattern = [];

/*7. you'll need a way to keep track of whether if the game has started or not 
so you can call mextSequence() on first keypress */
var started = false;

//7. create a new variable called level and start at 0
var level = 0;

/*7. use jQuery to detect when a keyboard key has been pressed,
when that happens for the first time call nextSequence*/
$(document).keypress(function(){
    if (!started) {

/*7. the h1 title starts out saying 'press A key to start", when the game has started 
changed this to say "level 0*/
    $("#level-title").text("level " + level);
    nextSequence();
    started = true;
    }
});

/*4. use jQuery to detect when any of the buttons are clicked 
and trigger a handlelr function */
  $(".btn").click(function() {
 
/*4. inside the handler, create a new variable called userChosenColour 
to store the id of the button that got click*/
    var userChosenColor = $(this).attr("id");

/*4. add the contents of the variable userChosenColour created in 
step 2 to end of this new userClickPattern*/
    userClickedPattern.push(userChosenColor);
//console.log(userClickedPattern);

/*5. in the same way we played sound in nextSequence(), when a
user clicks on a button, the corresponding sound should be played*/ 
    playSound(userChosenColor);

// add the animate function 
    animatePress(userChosenColor);

/*8. call check answer after user has clicked and chosen their 
answer, passing the index of the last answer in the user's sequence*/
    checkAnswer(userClickedPattern.length-1);
});

/*8. create a new function called checkAnswer(), 
it should take one input with the name currentLevel*/
function checkAnswer(currentLevel) {
    /*8. write an if statement inside checkAnswer() to check if the most recent 
    user answer is the same as the game pattern. 
    If so then log "success", otherwise log "wrong"*/
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) { 
         console.log("success");

    /*8.if the user got the most recent answer right, the check that tehy have 
    finished their sequence with another if statement*/
    if(userClickedPattern.length === gamePattern.length){

        /*8. call nextSequence() after a 1000 millisecond delay*/
        setTimeout(() => {
           nextSequence(); 
        }, 1000);
    }
    } else {
    /* 9. in sounds folder, there is a sound called wrong.mp3
    play this sound if the user got one of the answers wrong */
       playSound("wrong");
    /*9. in styles.css file, there is a class called "game-over", apply
    this class to the body of the website when the user gets one of the
    answers wrong and then remove it after 200 milliseconds. */
        $("body").addClass("game-over");
        setTimeout(() => {
            $("body").removeClass();
        }, 200);
    //9. change the h1 title to say "game over, press any key to restart"
        $("h1").text("Game Over, Press Any Key to Restart");

        /*10. call startOver() if the user gets the sequence wrong */
       startOver();
    }
}

/* 2. inside game.js create a new function call nextSequence()*/
function nextSequence() {

/*8.once nextSequence() is triggered, reset the userClickedPattern to 
an empty array ready for the next level*/
userClickedPattern = [];

//7. inside nextSequence(), increase the level by 1 every time nextSequence() is called
level++;

//7. inside nextSequence(), update the h1 with this change in the value of level
$("#level-title").text("Level " + level);

//2. create a variable that will generate random numbers up to 4 
    var randomNumber = Math.floor(Math.random() * 4);
//2. select a random colour from the buttons array
    var randomChosenColor = buttonColors[randomNumber]; 
//2. add the new randomChosenColor generated to the end of the gamePattern
    gamePattern.push(randomChosenColor); 
    
//3. use color ID and have them select randomly with animate    
    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100); 

/*5. refactor the code in playSound() sot that it will work for both 
playing sound in next sequence and when the user clicks a button*/ 
    playSound(randomChosenColor);

}

//5. create a function called playSound() that takes a single input parameter called name
function playSound(name) {
//5. add the variable audio to the play sound.
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play(); 
}

//6. create a function call animate, it should take a single input parameter called currentColor
function animatePress(currentColor) {
/*6. take a look at the styles.css file, you can see tehre is a calls called "pressed" 
it will add a box shadow and chages the background color to grey
use jQuery to add this 'pressed' class to the button that gets clicked inside animatePress()*/
    $("#" + currentColor).addClass("pressed");

    //6. set timeout for animation
    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed")
    }, 100);
}

//10.create a new function called startOver()
function startOver(){
    /*inside this function, you'll need to reset the values of level, 
    gamePattern and started varibales  */
    level = 0;
    gamePattern =[];
    started = false;
}