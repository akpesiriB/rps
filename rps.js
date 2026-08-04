//get doms
const gameContainer = document.querySelector('.container'),
    userResult = document.querySelector('.user_result img'),
    cpuResult = document.querySelector('.cpu_result img'),
    result = document.querySelector('.result'),
    optionImages = document.querySelectorAll('.option_image');

optionImages.forEach((image, index) => {
    image.addEventListener('click', () => {
        image.classList.add('active');
//This creates a reset animation/start state by making the cpu and user image rock
        userResult.src = cpuResult.src = "images2/rock.png";
        // shows wait while the game is “thinking”
        result.textContent = "Wait.."


        //loop through each option image again
        optionImages.forEach((image2, index2) => {
            //if the current index doesnt match the clicked index
            //remove the "active" class from the other option images
            index !== index2 && image2.classList.remove('active');
        });

        gameContainer.classList.add("start");


        //set a timeout to delay the result calculation
        let time = setTimeout(() => {
            gameContainer.classList.remove("start");
            //get the source of the clicked option image
            let imageSrc = image.querySelector('img').src;
            //set the user name to the clicked option image
            userResult.src = imageSrc;
            //Generate a random number between 0 nd 2
            let randomNumber = Math.floor(Math.random() * 3);
            //create an array of CPU image options
            let cpuImages = ['images2/rock.png', 'images2/paper.png', 'images2/scissors.png'];
            //set the CPU image to a random option from the array
            cpuResult.src = cpuImages[randomNumber];
            //assign a letter value to the cpu option ( r for rock, p for paper, s for scissors)
            let cpuValue = ['R', 'P', 'S'][randomNumber];
            //assign a letter value to the clicked option (based on index)
            let userValue = ['R', 'P', 'S'][index]; 

            //create an object with all possible outcomes
            let outcomes = {
                RR: "Tie",
                RP: "Cpu",
                RS: "You",
                PP: "Tie",
                PR: "You",
                PS: "Cpu",
                SS: "Tie",
                SR: "Cpu",
                SP: "You"


            };
            //look up the outcome values based on user and cpu options
            let outComeValue = outcomes[userValue + cpuValue];

            //Display the result
            result.textContent = userValue === cpuValue ? "Match Draw" : `${outComeValue} Won !! `

            console.log(outComeValue);
        }, 2500)
    });
});
