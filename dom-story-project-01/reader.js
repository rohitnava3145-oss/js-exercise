"use strict";

import missingFriuts from "./storyLibrary/mysteryStory.json" with {type : "json"};

import lionAndMouse from "./storyLibrary/lion and mouse.json" with {type:"json"};
import foxAndGrapes from "./storyLibrary/fox and grapes.json" with {type:"json"};
import castleStory from "./storyLibrary/castleStory.json" with {type:"json"};
import crystalStory from "./storyLibrary/crystalStory.json" with {type:"json"};
import elephantStory from "./storyLibrary/elephantStory.json" with {type:"json"};
import tortoisehare from "./storyLibrary/tortoise.json" with {type:"json"};
import wolfStory from "./storyLibrary/wolfStory.json" with {type:"json"};

const params = new URLSearchParams(window.location.search);
const selectedStory = params.get("story");

let story;

if(selectedStory === "lion"){
   story = lionAndMouse;
}else if(selectedStory === "missing"){

   story = missingFriuts;
}else if(selectedStory === "tortoise"){

   story = tortoisehare;
}else if(selectedStory === "fox"){
   story = foxAndGrapes;
}else if(selectedStory === "wolf"){

   story = wolfStory;
}else if(selectedStory === "elephant"){
   story = elephantStory;
}else if(selectedStory === "castle"){
   story = castleStory;
}else if(selectedStory === "crystal"){
   story = crystalStory;
}


const storyLine = [];

let currentScene = Number(localStorage.getItem(`currentScene-${selectedStory}`))|| 0;


function createStoryContainer(){

 const storyContainer = document.createElement("div");
 storyContainer.className = "story-container";
 const backText = document.createElement("h3");
 backText.className = "back-home";
 backText.textContent = "< Back";
 backText.style.cursor = "pointer";
 backText.addEventListener("click",()=>{
   window.location.href = "story.html";
 })
 const storyHeading = document.createElement("h1");
 storyHeading.className = "story-head";
 storyHeading.textContent = "🍎The Mystery Of The Missing Fruits";
 storyHeading.textContent =localStorage.getItem("storyTitle");
 
 const backImgBox = document.createElement("div");
 backImgBox.className = "back-Img";

 const storyBox = document.createElement("div");
 storyBox.className = "box-story";


 const storyContent = document.createElement("p");
 storyContent.className = "content";

 const storyEmoji = document.createElement("div");

 const storyInst = document.createElement("p");

 const storyProgress = document.createElement("p");



    let currentWord = Number(localStorage.getItem(`currentWord-${selectedStory}`))|| 0;
    let previousWord = null;


    function saveProgress(){

      localStorage.setItem(`currentScene-${selectedStory}`,currentScene);
      localStorage.setItem(`currentWord-${selectedStory}`,currentWord);
    }

    

   function loadScene(){

      storyContent.innerHTML = "";
      storyLine.length = 0;

    const scene = story[currentScene];
    const words = scene.text.split(" ");


      words.forEach(word =>{

         const lineWord = document.createElement("span");
         
         lineWord.textContent = word + " ";
         
         storyLine.push(lineWord);
         storyContent.append(lineWord);

      });

      storyLine[currentWord].style.background = "#FFB200";
      storyLine[currentWord].classList.add("active-word");
      previousWord = currentWord;

      
      }

      document.addEventListener("keydown",(event)=>{
         if(event.key === "ArrowRight"){
            if(previousWord !== null){
               storyLine[previousWord].style.background = "inherit";
            }
            if(currentWord < storyLine.length-1){
               storyLine[currentWord].classList.remove("active-word");
               currentWord++;
               storyLine[currentWord].classList.add("active-word");
               storyLine[currentWord].style.background = "#FFB200";
               previousWord = currentWord;
               saveProgress();


               if(currentWord === storyLine.length - 1){
                  storyEmoji.textContent = story[currentScene].emoji;
                  storyEmoji.style.display = "block";
                  backImgBox.style.backgroundImage = `url(./media/${story[currentScene].image})`;
               }
               
            }  
            
               else{
                  if(currentScene < story.length -1){
                     currentScene++;
                     currentWord = 0;
                     previousWord = 0;

                     storyEmoji.style.display = "none";
                     backImgBox.style.backgroundImage = "none";

                     loadScene();

                  }
               }
            }

        else if(event.key === "ArrowLeft"){

         if(previousWord !== null){
          storyLine[previousWord].style.background = "inherit";
            }

         if(currentWord > 0){

         storyLine[currentWord].classList.remove("active-word");   
         currentWord--;
         storyLine[currentWord].classList.add("active-word");

        if(currentWord < storyLine.length-1){
         storyEmoji.style.display = "none";
         backImgBox.style.backgroundImage = "none";

      }
        storyLine[currentWord].style.background = "#FFB200";
        previousWord = currentWord;
        saveProgress();

   }
   
   else{
      

      if(currentScene > 0){
         
         currentScene--;
         loadScene();

         storyLine[0].style.background = "inherit";  
         currentWord = 0;
         previousWord = 0;
         storyLine[0].style.background = "#FFB200";
         storyLine[0].classList.add("active-word");

      }
    

   }

}

});

 storyBox.append(storyContent,storyEmoji,storyInst,storyProgress);

  backImgBox.append(storyBox);

 storyContainer.append(backText,storyHeading,backImgBox);

 loadScene();

return storyContainer;

}

document.body.append(createStoryContainer());