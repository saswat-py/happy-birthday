
confirm("Are you Shreya?")
const giftContainer= document.getElementById('gift')
const cardElement= document.getElementById('card')

giftContainer.addEventListener('click', openCard);

function openCard(){
    giftContainer.style.display='none';
    cardElement.style.display='block';

}
function createConfetti(){
    const colors=['#ff4b72', '#26de81', '#fed330', '#4b7bec', '#a55eea'];

    for(let i=0; i<40; i++){
        const confetti=document.createElement('div');
        confetti.className='confetti';
        confetti.style.left= Math.random() *100 +"vw";
        confetti.style.backgroundColor= colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration=(Math.random() *2 + 2) + 's';
        confetti.style.animationDelay=(Math.random() * 1.5) +'s'

        document.body.appendChild(confetti);


    }
}
