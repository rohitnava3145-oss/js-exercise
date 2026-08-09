"use strict";

import storyLibrary from "./storyLibrary/storyLibrary.json" with {type: "json"};


 function createStoryCard(icon,title,type){

   const storyCard = document.createElement("div");
   storyCard.className = "story-card";

   const left = document.createElement("div");
   left.className = "left";

   const iconDiv = document.createElement("div");
   iconDiv.className = "icon";
   iconDiv.textContent = icon;

   const text = document.createElement("div");
   text.className = "text";

   const cardHead = document.createElement("h3");
   cardHead.textContent = title;

   const storyType = document.createElement("p");
   storyType.textContent = type;

   const arrow = document.createElement("div");
   arrow.className = "arrow";
   arrow.innerHTML = "&rsaquo;"; 


   text.append (cardHead,storyType);

   left.append(iconDiv,text);

   storyCard.append(left,arrow);

   return storyCard;

 }

 function createStoryLibrary(){

   const CardHeading = document.createElement("h3");
   CardHeading.textContent = "Interactive Story 📚";
   CardHeading.className = "card-title";

   const storyLibrary = document.createElement("div");
   storyLibrary.className = "story-collections";

   const storyContainer = document.createElement("div");
   storyContainer.className = "story-list";

   const mysteryStoryCard = createStoryCard("🍎","The Mystery Of The Missing Fruits","Adventure Story");
   

   mysteryStoryCard.addEventListener("click",()=>{
      
      localStorage.setItem("storyTitle","🍎 The Mystery Of The Missing Fruits");

      window.location.href = "reader.html?story=missing";
      
   });

   const lionStoryCard = createStoryCard(
      "🦁",
      "The Lion And The mouse",
      "moral story");
   
   lionStoryCard.addEventListener("click",()=>{

      localStorage.setItem("storyTitle","🦁 The Lion And The mouse 🐀");

      
      window.location.href = "reader.html?story=lion";

   });

   const tortoiseStoryCard = createStoryCard(
      "🐢",
      "The Tortoise and the Hare",
      "Classic Story");
   

   tortoiseStoryCard.addEventListener("click",()=>{

       localStorage.setItem("storyTitle","🐢 The Tortoise and the Hare");
      
      window.location.href = "reader.html?story=tortoise";

   });

   const foxStoryCard = createStoryCard("🦊","The Fox and the Grapes","Moral Story");
   
   foxStoryCard.addEventListener("click",()=>{

      localStorage.setItem("storyTitle","🦊 The Fox and the Grapes");

      window.location.href = "reader.html?story=fox";

   });

   const wolfStoryCard = createStoryCard("🐺","The Boy Who Cried Wolf","Moral Story");

   wolfStoryCard.addEventListener("click",()=>{

    localStorage.setItem("storyTitle","🐺 The Boy Who Cried Wolf");

     window.location.href = "reader.html?story=wolf";
     
   });

   const elephantStoryCard =createStoryCard("🐘","The Clever Elephant","Adventure Story");

   elephantStoryCard.addEventListener("click",()=>{

      localStorage.setItem("storyTitle","🐘 The Clever Elephant");

      window.location.href = "reader.html?story=elephant";

   });

   const castleStoryCard = createStoryCard("🏰","The Forgotten Castle","Fantacy Story");

   castleStoryCard.addEventListener("click",()=>{

      localStorage.setItem("storyTitle","🏰 The Forgotten Castle");

      window.location.href = "reader.html?story=castle";

   });


   const crystalStoryCard = createStoryCard("💎","The Magical Crystal","Fantacy Story");
   
   crystalStoryCard.addEventListener("click",()=>{

      localStorage.setItem("storyTitle","💎 The Magical Crystal");

      window.location.href = "reader.html?story=crystal";
   });

   storyContainer.append(mysteryStoryCard,lionStoryCard,tortoiseStoryCard,foxStoryCard,
                         wolfStoryCard,elephantStoryCard,castleStoryCard,crystalStoryCard);
   storyLibrary.append(CardHeading,storyContainer);

   return storyLibrary;

   
}

 document.body.append(createStoryLibrary());
 


 
