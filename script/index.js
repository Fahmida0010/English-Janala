
const createElements=(arr)=>{
 const htmlElements=arr.map(el =>`
 <span class="btn">${el}</span>`);
 console.log(htmlElements.join(" "));

  return htmlElements.join(" ");
};

function pronounceWord(word){
  const utterance=new SpeechSynthesisUtterance(word);
  utterance.lang="en-EN"; //english
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  if (status) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden");
  }
};
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then((json) => displayLesson(json.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach(btn => {
    btn.classList.add("btn-outline");
    btn.classList.remove("btn-primary");
  });
};

const loadLevelWord = (id) => {
   manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then(res => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      if (clickBtn) {
        clickBtn.classList.remove("btn-outline");
        clickBtn.classList.add("btn-primary");
      }

      displayLevelWord(data.data);
    });
};

const loadwordDetail=async(id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  console.log(url);
  const res =await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};
  const displayWordDetails=(word)=> {
   console.log(word);
   const detailsBox= document.getElementById("details-container");
   detailsBox.innerHTML=`
   
     <div class="">
        <h2 class="text-2xl font-bold">
        ${word.word} ( <i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation}) </h2>
      </div>
       <div class="">
        <h2 class="font-bold">Meaning</h2>
        <p>${word.meaning} </p>
      </div>
      <div class="">
        <h2 class="font-bold">Example</h2>
        <p>${word.sentence} </p>
      </div>
      <div class="">
        <h2 class="font-bold">Synonym</h2>
 <div class="">${createElements(word.synonyms)}</div>
      </div>
    </div>
   
   `;
    document.getElementById("word_modal").showModal();
};

const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

 if(words.length ==0){
  wordContainer.innerHTML =`  
   <div class="text-center bg-sky-100 col-span-full rounded py-10">
   <img class="mx-auto" src="/assets/alert-error.png"/>
<p class="text-xl font-medium text-gray-400">“There are currently no vocabulary items associated with this lesson.” </p>
<h2 class="font-bold text-2xl">Continue to the following lesson.</h2>
  </div>
   `;
   manageSpinner(false);
  return;
 }

  words.forEach(word => {
    const card = document.createElement("div");

    card.innerHTML = `
      <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
        <h2 class="font-bold text-2xl">${word.word? word.word:"No words found"}</h2>
        <p class="font-semibold">${word.meaning ? word.meaning : "Meaning not found"}
        /${word.pronunciation ?word.pronunciation:"pronunciation not found" }</p>
        <div class="text-2xl font-medium font-bangla">${word.meaning_bn || ""}</div>
        <div class="flex justify-between items-center mt-4">

      
          <button onclick="loadwordDetail(${word.id})" class="btn
           bg-[#1A91FF10] hover:bg-[#1A91FF80]">

            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button onclick="pronounceWord('${word.word

          }')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    `;

    wordContainer.append(card);
  })
   manageSpinner(false);

};
const displayLesson = (lessons) => {
  // 1. get the container & empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  // 2. loop through lessons
  for (let lesson of lessons) {
    console.log(lesson);

    // 3. create element
    const btnDiv = document.createElement("div");

    btnDiv.innerHTML =`
  <button id ="lesson-btn-${lesson.level_no}" onclick = "loadLevelWord(${lesson.level_no})" 
  class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book-open"></i>
        Lesson-${lesson.level_no}
      </button>`;

    // 4. append into container
    levelContainer.append(btnDiv);
  }
};

loadLessons();

document.getElementById("btn-search").addEventListener("click", ()=>{
  removeActive();
  const input=document.getElementById("input-search");
  const searchValue=input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then(res=>res.json())
  .then((data)=>{
    const allwords=data.data;
    console.log(allwords);
    const filterWords = allwords.filter(word=>word.word.
      toLowerCase().includes(searchValue)
    );
    displayLevelWord(filterWords);
  });
  console.log(filterWords);
});