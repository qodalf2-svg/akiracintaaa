/* =====================================================
   CONFIG
===================================================== */

const PASSWORD = "1912";

const SONGS = {
    you: "music/you.mp3",
    risk: "music/risk-it-all.mp3",
    about: "music/about-you.mp3"
};

const PREVIEW_DURATION = 15000;



/* =====================================================
   ELEMENTS
===================================================== */

const pages = document.querySelectorAll(".page");

const modal = document.getElementById("modalSalah");

const passBoxes = document.querySelectorAll(".pass-box");

const preview = document.getElementById("preview");

const nowPlaying = document.getElementById("nowPlaying");

const bgMusic = document.getElementById("bgMusic");


/* =====================================================
   STATE
===================================================== */

let input = "";

let previewTimer = null;



/* =====================================================
   PAGE
===================================================== */

function showPage(id){

    stopPreview();

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    document
        .getElementById(id)
        .classList.add("active");

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}



/* =====================================================
   PASSWORD DISPLAY
===================================================== */

function updatePassword(){

    passBoxes.forEach((box,index)=>{

        if(index<input.length){

            box.textContent="●";

            box.classList.add("filled");

        }else{

            box.textContent="";

            box.classList.remove("filled");

        }

    });

}



function resetPassword(){

    input="";

    updatePassword();

}



/* =====================================================
   PASSWORD CHECK
===================================================== */

function checkPassword(){

    if(input===PASSWORD){

        resetPassword();

        createHeartRain();

        startMusic();

        showPage("page2");

        return;

    }

    document
        .getElementById("page1")
        .classList.add("shake");

    setTimeout(()=>{

        document
            .getElementById("page1")
            .classList.remove("shake");

    },400);

    modal.classList.add("active");

    resetPassword();

}



/* =====================================================
   MODAL
===================================================== */

function closeModal(){

    modal.classList.remove("active");

}



/* =====================================================
   KEYPAD
===================================================== */

function handleKey(key){

    if(key==="clear"){

        input=input.slice(0,-1);

        updatePassword();

        return;

    }

    if(key==="enter"){

        if(input.length===4){

            checkPassword();

        }

        return;

    }

    if(input.length>=4) return;

    input+=key;

    updatePassword();

}



/* =====================================================
   EVENT DELEGATION
===================================================== */

document.addEventListener("click",(e)=>{

    const key=e.target.closest("[data-digit]");

    if(key){

        handleKey(key.dataset.key);

        return;

    }

    const nav=e.target.closest("[data-page]");

    if(nav){

        showPage(nav.dataset.page);

        return;

    }

    if(e.target.closest("[data-close-modal]")){

        closeModal();

        return;

    }

    const song=e.target.closest(".song");

    if(song){

        playPreview(song.dataset.song,song);

    }

});
/* =====================================================
   HEART RAIN
===================================================== */

function createHeartRain(count = 40){

    for(let i=0;i<count;i++){

        const heart = document.createElement("span");

        heart.className = "heart";

        heart.textContent = Math.random() > .5 ? "💚" : "🤍";

        heart.style.left = Math.random()*100 + "vw";

        heart.style.animationDuration =
            (3 + Math.random()*3) + "s";

        heart.style.fontSize =
            (18 + Math.random()*18) + "px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    }

}



/* =====================================================
   SAKURA
===================================================== */

function createSakura(){

    const petal = document.createElement("span");

    petal.className = "sakura";

    petal.textContent = "🌸";

    petal.style.left = Math.random()*100 + "vw";

    petal.style.fontSize =
        (18 + Math.random()*16) + "px";

    petal.style.animationDuration =
        (6 + Math.random()*4) + "s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },10000);

}

setInterval(createSakura,700);
 

/* =====================================================
   PLAYLIST
===================================================== */

function stopPreview(){

    clearTimeout(previewTimer);

    preview.pause();

    preview.currentTime = 0;

    document
        .querySelectorAll(".song")
        .forEach(song=>{

            song.classList.remove("playing");

        });

    nowPlaying.style.display = "none";

    nowPlaying.textContent = "";

    if(bgMusic){

        bgMusic.volume = 0.35;

    }

}



function playPreview(name,button){

    stopPreview();

    if(!SONGS[name]) return;

    bgMusic.volume = 0.12;

    preview.src = SONGS[name];

    preview.play().catch(()=>{});

    button.classList.add("playing");

    nowPlaying.style.display = "block";

    nowPlaying.textContent =
        "🎵 Now Playing : " +
        button.querySelector(".song-title").textContent;

    previewTimer = setTimeout(()=>{

        stopPreview();

    },PREVIEW_DURATION);

}

/* =====================================================
   BACKGROUND MUSIC
===================================================== */

function startMusic(){

    if(!bgMusic) return;

    if(!bgMusic.paused) return;

    bgMusic.volume = 0;

    bgMusic.play().catch(()=>{});

    let volume = 0;

    const fade = setInterval(()=>{

        volume += 0.02;

        if(volume >= 0.35){

            volume = 0.35;

            clearInterval(fade);

        }

        bgMusic.volume = volume;

    },100);

}

/* =====================================================
   GALLERY
===================================================== */

document
.querySelectorAll(".gallery img")
.forEach(img=>{

    img.addEventListener("click",()=>{

        window.open(img.src,"_blank");

    });

});

/* =====================================================
   INIT
===================================================== */

updatePassword();

showPage("page-password");



/* =====================================================
   OPTIONAL
===================================================== */

preview.addEventListener("ended",()=>{

    stopPreview();

});

window.addEventListener("beforeunload",()=>{

    stopPreview();

});
