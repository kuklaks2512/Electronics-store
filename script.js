let infovault = ["",
    "a pretty and good guy who stole my fridge",
    "the cat who ate lebron james' soul and is now the most powerful being in the universe",
    "aaaaaaaaaaaaa",
    ""
    
];

let number = 0;
const items = document.querySelectorAll('.item');
const IWclose = document.querySelector('.close');
const InfoWindow = document.querySelector('.infowindow');

IWclose.addEventListener('click', () => {
    InfoWindow.style.scale = "0";
    InfoWindow.style.opacity = "0";
    InfoWindow.style.bottom = "60vh";
});

items.forEach(item => {
    item.addEventListener('click', () => {
        const opacity = window.getComputedStyle(item).opacity;
        if (opacity === "1") {
            const h1 = item.querySelector('h1');
            const p  = item.querySelector('p');
            const img = item.querySelector('img');
            const secondClass = item.classList[1];

            InfoWindow.style.scale = "1";
            InfoWindow.style.opacity = "1";
            InfoWindow.style.bottom = "6vh";

            InfoWindow.querySelector('.IW-p').textContent = infovault[secondClass];
            InfoWindow.querySelector('.IW-h1').textContent = h1.textContent;

            let priceText = p.textContent;
            let fullPrice = priceText.replace('P', 'Full p');
            InfoWindow.querySelector('.IW-fullprize').textContent = fullPrice;

            let onePrice = fullPrice.replace('Full price', 'Price for one');
            InfoWindow.querySelector('.IW-prize').textContent = onePrice;

            InfoWindow.querySelector('.IW-img').src = img.src;
        }
    });
});




let input = document.querySelector('.input');
let itemNames = document.querySelectorAll('.item');


input.addEventListener("input", function(event) {
    event.preventDefault();
    let input_variable = input.value.trim().toLowerCase();
    itemNames.forEach(function(OneItem) {
      if(input_variable != ""){
        if(OneItem.querySelector("h1").innerHTML.toLowerCase().includes(input_variable)){
          OneItem.style.opacity = "1";

        } else{
          OneItem.style.opacity = "0.1";
        }
      } else{
        OneItem.style.opacity = "1";
      }
    })
});



const main = document.querySelector('main')
const introduser = document.querySelector('.introduser')
const cartbutton = document.querySelector('.cart')
const cartwindow = document.querySelector('.cartwindow')
let cartwindowopen = 0;



cartbutton.addEventListener("click",function(){
  if(cartwindowopen == 0){
main.style.display = "none"
introduser.style.display = "none"
cartwindow.style.display = "flex"
cartwindowopen = 1;
}
else{
  main.style.display = "block"
introduser.style.display = "block"
cartwindow.style.display = "none"
cartwindowopen = 0;
}
});

const cartitems = document.querySelectorAll('.cartitem');


