let infovault = ["",
    "a pretty and good guy who stole my fridge",
    "the cat who ate lebron james' soul and is now the most powerful being in the universe",
    "aaaaaaaaaaaaa"
    
];

let number = 0;
const items = document.querySelectorAll('.item');
const IWclose = document.querySelector('.close');
const InfoWindow = document.querySelector('.infowindow');

IWclose.addEventListener('click', () => {
    InfoWindow.style.scale = "0";
});

items.forEach(item => {
    item.addEventListener('click', () => {
        
        const h1 = item.querySelector('h1');
        const p  = item.querySelector('p');
        const img = item.querySelector('img');
        const secondClass = item.classList[1];

        InfoWindow.style.scale = "1";

        InfoWindow.querySelector('.IW-p').textContent   = infovault[secondClass];
        InfoWindow.querySelector('.IW-h1').textContent  = h1.textContent;

        let priceText = p.textContent;
        let fullPrice = priceText.replace('P', 'Full p');
        InfoWindow.querySelector('.IW-fullprize').textContent = fullPrice;

        let onePrice = fullPrice.replace('Full price', 'Price for one');
        InfoWindow.querySelector('.IW-prize').textContent = onePrice;

        InfoWindow.querySelector('.IW-img').src = img.src;
    });
});