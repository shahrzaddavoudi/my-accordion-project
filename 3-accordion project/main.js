

const questionItem= document.querySelectorAll('.question-item');
const answerBox = document.querySelectorAll('.answer-box');
questionItem.forEach((item) => {
  item.addEventListener('click', ()=>{
    const answerItem = item.querySelector('.answer-box');
    const answerText = item.querySelector('.answer-text');

    const answerHight= answerText.getBoundingClientRect().height;
    if (item.classList.contains("showAnswer")){

       answerBox.forEach((answer) =>{
        const flashItem = answer.parentElement;
        flashItem.classList.remove("showAnswer")
            answer.style.height = 0;
       })
    }else{



       answerBox.forEach((answer) =>{
        const flashItem = answer.parentElement;
        flashItem.classList.remove("showAnswer")
         answer.style.height = 0;

       })


      item.classList.add("showAnswer")
      answerItem.style.height=answerHight + "px";
    }
  })

});