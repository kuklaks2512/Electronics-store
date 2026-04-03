//інформація до предметів

let infovault = [
    "",
    "Graphics chip: GeForce RTX 5060 Ti<br>Memory size: 8 GB<br>Memory type: GDDR7<br>Memory bus width: 128 bit<br>Cooling system type: Active<br>",
    "Graphics chip: GeForce GTX 1050<br>Memory size: 2 GB<br>Memory type: GDDR5<br>Memory bus width: 128 bit",
    "Graphics chip: GeForce GT 1030<br>Memory size: 2 GB<br>Memory type: GDDR5<br>Memory bus width: 64 bit<br>Cooling system type: Active<br>",
    "Graphics chip: GeForce RTX 5090<br>Memory size: 32 GB<br>Memory type: GDDR7<br>Memory bus width: 512 bit<br>Cooling system type: Active<br>",
    "Graphics chip: GeForce RTX 5060<br>Memory size: 8 GB<br>Memory type: GDDR7<br>Memory bus width: 128 bit<br>Cooling system type: Active<br>",

    "Keyboard type: Membrane<br>Connection: Wired<br>Form factor: Full-size (100%)<br>Layout: English / Ukrainian<br>Compatibility with Linux, Mac OS, Microsoft Windows<br>Key features: Classic, Island, Standard stroke",
    "Keyboard type: Mechanical<br>Connection: Wired<br>Form factor: 75%<br>Layout: English<br>Features: Silent<br>OS compatibility: Android, Chrome OS, Linux, Mac OS, Microsoft Windows, iOS, iPadOS",
    "Comfortable use<br>105 keys enhanced Windows layout<br>Plug and play<br>USB connection<br>Large keys: 1,3 x 1,4 cm<br>Large, bold print for visual assistance: 1cm height<br>High contrast<br>Dimensions: 44,5 x 14 x 3cm<br>Available in English, French and German<br>Compatible with Windows 10 / 8 / 7 / Vista / XP<br>Colours available:White,Yellow,Black",

    "Memory size: 64 GB<br>Memory type: DDR5 SDRAM<br>Memory frequency: 6000 MHz<br>Purpose: For desktop PCs<br>Memory timing scheme: CL30-36-36<br>Number of sticks: 2",
    "Memory size: 16 GB<br>Memory type: DDR4 SDRAM<br>Memory frequency: 3200 MHz<br>Purpose: For desktop PCs<br>Memory timing scheme: CL16-20-20-40<br>Number of sticks: 2",
    "Memory size: 8 GB<br>Memory type: DDR4 SDRAM<br>Memory frequency: 2666 MHz<br>Purpose: For desktop PCs<br>Memory timing scheme: CL19<br>Number of sticks: 1",
    "Memory size: 32 GB<br>Memory type: DDR5 SDRAM<br>Memory frequency: 6000 MHz<br>Purpose: For desktop PCs<br>Memory timing scheme: CL30-36-36<br>Number of sticks: 2"
];
//основні елементи
const cartclipboard = document.querySelector('.cartwindow').innerHTML;
let priceforeverything = 0;
let priceforeverythingtext = document.querySelector('h3');

let number = 0;
const items = document.querySelectorAll('.item');
const IWclose = document.querySelector('.close');
const InfoWindow = document.querySelector('.infowindow');


const IWitemcount = InfoWindow.querySelector(".IW-count");
const IWitemcountplus = InfoWindow.querySelector(".plus");
const IWitemcountminus = InfoWindow.querySelector(".minus");
let buyall = document.querySelector(".buyall")


let currentActiveItem = null;

//закриття вікна інформації
IWclose.addEventListener('click', () => {
    InfoWindow.style.scale = "0";
    InfoWindow.style.opacity = "0";
    InfoWindow.style.bottom = "60vh";
    currentActiveItem = null; 

});

//додати один предмет у вікні інформації
IWitemcountplus.addEventListener('click', () => {
    if (currentActiveItem) {
        let count = +currentActiveItem.getAttribute("itemcount") + 1;
        currentActiveItem.setAttribute("itemcount", count);
        IWitemcount.textContent = count;
        updateFullPrice(count); 
    }
});
//відняти один предмет у вікні інформації
IWitemcountminus.addEventListener('click', () => {
    if (currentActiveItem) {
        let count = +currentActiveItem.getAttribute("itemcount") - 1;
        if (count < 0) count = 0;
        currentActiveItem.setAttribute("itemcount", count);
        IWitemcount.textContent = count;
        updateFullPrice(count);
    }
});

//оновлення пової ціни (price * amount_of_item)
function updateFullPrice(count) {
    if (!currentActiveItem) return;
    const p = currentActiveItem.querySelector('p');
    let priceText = p.textContent;
    let priceMatch = priceText.match(/\$?(\d+(\.\d+)?)/);
    let price = priceMatch ? parseFloat(priceMatch[1]) : 0;
    let fullPrice = 'Full price: $' + (count * price).toFixed(2);
    InfoWindow.querySelector('.IW-fullprice').textContent = fullPrice;

}
//для кожного предмету
items.forEach(item => {
    //створюється каунтер кількості цього предмету
    item.setAttribute("itemcount", 0);

    const itembuybutton = item.querySelector('button');
    
    //і івент на кнопку "buy item"
    itembuybutton.addEventListener("click", (e) => {
        e.stopPropagation(); 
        let newCount = 1 + +item.getAttribute("itemcount");
        item.setAttribute("itemcount", newCount);
        console.log("Item count:", newCount);
    });

//відкриття вікна інформації
    item.addEventListener('click', () => {
        currentActiveItem = item;

        const h1 = item.querySelector('h1');
        const p = item.querySelector('p');
        const img = item.querySelector('img');
        
  
        IWitemcount.textContent = item.getAttribute("itemcount");

        const secondClass = item.classList[1];


        InfoWindow.style.scale = "1";
        InfoWindow.style.opacity = "1";
        InfoWindow.style.bottom = "6vh";


        InfoWindow.querySelector('.IW-p').innerHTML = infovault[secondClass] || "";
        InfoWindow.querySelector('.IW-h1').textContent = h1.textContent;

        let priceText = p.textContent;
        let priceMatch = priceText.match(/\$?(\d+(\.\d+)?)/);
        
        let price = priceMatch ? parseFloat(priceMatch[1]) : 0;
        InfoWindow.querySelector('.IW-price').textContent = "Price for one: $" + price.toFixed(2);
        InfoWindow.querySelector('.IW-fullprice').textContent = "Full price: $" + price * +currentActiveItem.getAttribute("itemcount");
        InfoWindow.querySelector('.IW-img').src = img.src;

    });
});

//пошук :D
let input = document.querySelector('.input');
input.addEventListener("input", function(event) {
    let input_variable = input.value.trim().toLowerCase();
    items.forEach(function(OneItem) {
        if (input_variable != "") {
            if (OneItem.querySelector("h1").innerHTML.toLowerCase().includes(input_variable)) {
                OneItem.style.opacity = "1";
            } else {
                OneItem.style.opacity = "0.1";
            }
        } else {
            OneItem.style.opacity = "1";
        }
    });
});

//речі для кошика
const main = document.querySelector('main');
const introduser = document.querySelector('.introduser');
const cartbutton = document.querySelector('.cart');
const cartwindow = document.querySelector('.cartwindow');
let cartwindowopen = 0;
//відкривалочка кошика
cartbutton.addEventListener("click", function() {
    if (cartwindowopen == 0) {
        main.style.display = "none";
        introduser.style.display = "none";
        cartwindow.style.display = "flex";
        cartwindowopen = 1;
        priceforeverything = 0;
        for (let i = 0; i < items.length; i++) {
        cartitemsadd(i)
        priceforeverythingtext.innerHTML = "Price for everything: $" + +priceforeverything
}
//кнопочка для покупки всього що в кошику
        buyall = document.querySelector(".buyall");
        buyall.addEventListener("click", () => {
            console.log("Buy all clicked");
            // Simulate buying all items
            if (priceforeverything > 0) {
                alert(`Purchase successful! Total: $${priceforeverything.toFixed(2)}`);
                window.location.reload();
            } else {
                alert("Cart is empty! Add items before buying.");
                window.location.reload();
            }
        });
    } else {
            cartwindow.innerHTML = cartclipboard;
            priceforeverythingtext = document.querySelector('h3');
            buyall = document.querySelector(".buyall")
        main.style.display = "block";
        introduser.style.display = "block";
        cartwindow.style.display = "none";
        cartwindowopen = 0;
     
        priceforeverything = 0;

    }
});
//це згортання хедеру вверх і вниз
let header = document.querySelector("header")
let lastScrollTop = 0;

window.addEventListener('scroll', function() {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop) {
        header.style.top = -90;
    } else {
        header.style.top = 0;
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}, false);

//додає предмети в кошик коли його відкривають
function cartitemsadd(functionnumber) {

const maincartitem = document.querySelector('.cartitem');
maincartitem.style.display = "flex";
const clonedItem = maincartitem.cloneNode(true);

cartwindow.appendChild(clonedItem);
clonedItem.setAttribute("itemnumber", functionnumber + 2);

clonedItem.querySelector('h1').textContent = items[functionnumber].querySelector('h1').textContent;
clonedItem.querySelector('img').src = items[functionnumber].querySelector('img').src;
clonedItem.querySelector('.C-price').textContent = items[functionnumber].querySelector('p').textContent.replace("Price: ", "Price for one: ");
clonedItem.querySelector('.C-fullprice').textContent = "Full price: $" + Math.round((+items[functionnumber].querySelector('p').textContent.replace("Price: $", "") * items[functionnumber].getAttribute("itemcount")) * 100) / 100;
clonedItem.querySelector('.C-count').textContent = items[functionnumber].getAttribute("itemcount");

priceforeverything = Math.round((priceforeverything + (+items[functionnumber].querySelector('p').textContent.replace("Price: $", "") * items[functionnumber].getAttribute("itemcount"))) * 100) / 100



if (items[functionnumber].getAttribute("itemcount") == 0){
   clonedItem.style.display = "none";
}

maincartitem.style.display = "none";
forcartitems()
}


//а це застосовує інформацію для предметів кошику
function forcartitems(){
let cartitems = cartwindow.querySelectorAll('.cartitem');
cartitems.forEach(citem => {
    citem.addEventListener("click", () => {
        let itemnumber = citem.getAttribute("itemnumber");
        let itemIndex = itemnumber - 2;
        let correspondingItem = items[itemIndex];
        
        if (correspondingItem) {
            currentActiveItem = correspondingItem;
            
            const h1 = correspondingItem.querySelector('h1');
            const p = correspondingItem.querySelector('p');
            const img = correspondingItem.querySelector('img');
            
            IWitemcount.textContent = correspondingItem.getAttribute("itemcount");
            
            const secondClass = correspondingItem.classList[1];
            
            InfoWindow.style.scale = "1";
            InfoWindow.style.opacity = "1";
            InfoWindow.style.bottom = "6vh";
            
            InfoWindow.querySelector('.IW-p').innerHTML = infovault[secondClass] || "";
            InfoWindow.querySelector('.IW-h1').textContent = h1.textContent;
            
            let priceText = p.textContent;
            let priceMatch = priceText.match(/\$?(\d+(\.\d+)?)/);
            
            let price = priceMatch ? parseFloat(priceMatch[1]) : 0;
            InfoWindow.querySelector('.IW-price').textContent = "Price for one: $" + price.toFixed(2);
            InfoWindow.querySelector('.IW-fullprice').textContent = "Full price: $" + (price * +correspondingItem.getAttribute("itemcount")).toFixed(2);
            InfoWindow.querySelector('.IW-img').src = img.src;
        }
        

    });
});

}

