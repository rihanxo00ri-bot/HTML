let translations = {
    en: {
        title: "HELLO",
        description: "Welcome to our Services"
    },
    hi: {
        title: "नमस्ते",
        description: "हमारी सेवाओं में आपका स्वागत है"
    },
    fr: {
        title: "BONJOUR",
        description: "Bienvenue dans nos services"
    },
    de: {
        title: "HALLO",
        description: "Willkommen bei unseren Dienstleistungen"
    },
    ur: {
        title: "ہیلو",
        description: "ہماری خدمات میں خوش آمدید"
    }
};

let key = document.querySelectorAll("[data-key]");

let language = document.querySelector("#language");

const DEFAULT_LANGUAGE = "en";

function updatelanguage(lang){
    
    if(!translations[lang]){
        console.warn(`Warning: Language "${lang}" is not supported. failling back to english`);
        lang = DEFAULT_LANGUAGE;
    }
   
      key.forEach(function(elemnt){
        let datakey = elemnt.dataset.key;
        elemnt.textContent = translations[lang][datakey]
             || translations[DEFAULT_LANGUAGE][datakey]
             || datakey;
        
});
 
};


function savelanguage(lang){
   localStorage.setItem("selectedlang", lang);
};

function loadlanguage(){
   return localStorage.getItem("selectedlang")
};

language.addEventListener("change" , function(e){
    let val =  e.target.value; 
    

    updatelanguage(val);
    savelanguage(val);

});


window.addEventListener("DOMContentLoaded", function(){
        let savelang = loadlanguage();
        if(savelang){
            updatelanguage(savelang);
            language.value = savelang;
        }

        else{
            updatelanguage(DEFAULT_LANGUAGE);
            language.value = DEFAULT_LANGUAGE;
        }
});

