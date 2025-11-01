let QuizArray = [{
  question:"Que:1 Which Language runs in webbrowser?",
  option:["Java","Python","C","JavaScript"],
  answer:"JavaScript",
  type:"radio"
},
{
  question:"Que:2 Which of these are Javascript framework/Libraries?",
  option:["Angular","React","Vue","Banana"],
  answer:["Angular","React","Vue"],
  type:"checkbox"
},
{
  question:"Que:3 What does HTML stand for?",
  option:["Hyper Text Markup Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language","Hyper Tool Modern Languare"],
  answer:"Hyper Text Markup Language",
  type:"radio"
},
{
  question:"Que:4 Which of these are backend programming language?",
  option:["Node.js","python","Ruby","CSS"],
  answer:["Node.js","python","Ruby"],
  type:"checkbox"
},
{
  question:"Que:5 What is the correct way to declare a variable?",
  option:["let name","const name","var name", "All"],
  answer:"All",
  type:"radio"
},
{
  question:"Que6 Inside which HTML do we put the JS?",
  option:["<script>","<style>","<div>","<link>"],
  answer:"<script>",
  type:"radio",
},
{
  question:"Que7 What is the result of '5'+3 in JS?",
  option:["8","53","undefined","NAN"],
  answer:"53",
  type:"radio"
},
{
  question:"Que8 Which event occurs when user clicks on HTML element?",
  option:["onchange","onmouseover","onmouseclick","onclick"],
  answer:"onclick",
  type:"radio"
},
{
  question:"Que9 What does CSS stand for?",
  option:["Cascading Style Sheets", "Computer Style Syntax","Creative Style Sheets","Client Side Styles"],
  answer:"Cascading Style Sheets",
  type:"radio"
},
{
  question:"Que10 Which operater is used to assign value in JS?",
  option:["*","%","=","-"],
  answer:"=",
  type:"radio",
}
];


const startButton = document.querySelector('.startQuiz');
const box = document.querySelector('.box')
const questionElement = document.querySelector('.question');
const labelElement1 = document.querySelector('.label1');
const labelElement2 = document.querySelector('.label2');
const labelElement3 = document.querySelector('.label3');
const labelElement4 = document.querySelector('.label4');
const allInput      = document.querySelectorAll('.input');
const inputElement1 = document.querySelector('.input1');
const inputElement2 = document.querySelector('.input2');
const inputElement3 = document.querySelector('.input3');
const inputElement4 = document.querySelector('.input4');
const submitButton = document.querySelector('.submitButton');
const popUp1 = document.querySelector('.rightAnswerPopup');
const popUp2 = document.querySelector('.wrongAnswerPopup');
const popUp3 = document.querySelector('.lastPopup');

const labelArray = [labelElement1,labelElement2,labelElement3,labelElement4];
const inputArray = [inputElement1,inputElement2,inputElement3,inputElement4];
let n = 0;
startButton.addEventListener('click',()=>{
  box.style.display = 'block';
  startButton.style.display = 'none';
  loadData();
});

submitButton.addEventListener('click',()=>{
  checkResult();
})

function loadData(){  
  popUp3.style.display = 'none';
  let QuestionData = QuizArray[n];
  let question = QuestionData.question;
  let option  = QuestionData.option;
  let type = QuestionData.type;
  questionElement.textContent = question;
  // we have four label and four inputs for four options
  // this loop will give each label and each input required data
  for(c=0; c<=option.length-1; c++){
    labelArray[c].htmlFor = `option${c}`; // Link label to input via 'htmlFor' and 'id'.
    labelArray[c].textContent = option[c];
    inputArray[c].type = type;
    inputArray[c].id = `option${c}`;
    inputArray[c].value = option[c];
    inputArray[c].name = 'currentQuestionOptions';
  }
};
function checkResult (){
  let QuestionData = QuizArray[n]; // Accessing same Object as Above in loadData ( )
  let answer = QuestionData.answer; // taking answer out so we can compare with userInput.
    
  if(QuestionData.type === 'radio'){
    const selectedRadio = document.querySelector('input[name="currentQuestionOptions"]:checked');
    // we have input that user has selected
    if(selectedRadio.value === answer){ // compare userInput with answer saved
      popUp1.style.display = 'block';  // make our first popUp appear
      setTimeout(()=>{                // this function will hide popUp again after given time.
      popUp1.style.display = 'none';
      },1500);      // time is in miliseconds so 1500 = 1.5 seconds
      if( n < QuizArray.length -1 ){// n should not increase endlessly
        n++;
        loadData();
      }
      else{  // we can not increase the n meaning Quiz is over. 
        box.style.display = 'none'; // hide the box that contains questions
        startButton.style.display = 'block'; // show start Quiz Button
        popUp3.style.display = 'block';  // third popUp will tell the user the Quiz is Over.
        setTimeout(()=>{
          popUp3.style.display = 'none';
        },3000);
      }
    }
    else{ // If the answer is wrong
      popUp2.style.display = 'block'; // make the popUp appear
      setTimeout(()=>{  // after a certain make the popUp hidden.
        popUp2.style.display = 'none';
        },1500
      );
      box.style.display = 'none';// Hide the box that contains the questions.
      startButton.style.display = 'block'; // show the startQuiz button.
    }
  }
  else if(QuestionData.type ==='checkbox'){ // If the DataType is 'checkbox'
    const selectedCheckBoxes = document.querySelectorAll('input[name="currentQuestionOptions"]:checked');
    // we got user response 
    const userInput= [];// made an Array to save userInput because there will be more than one value
    selectedCheckBoxes.forEach((checkbox)=>{// To access every every checkbox selected by User.
      userInput.push(checkbox.value); // One by One saving values inside the Array.
    })
    if(userInput[0] === answer[0] && userInput[1] === answer[1] && userInput[2] === answer[2]){
     // comparing userInput with answer saved, both are saved inside an Array. 
      popUp1.style.display = 'block'; // if answer is right this popUp will show up.
      setTimeout(()=>{ // After certain time this popUp will be hidden.
      popUp1.style.display = 'none';
      },1500);

      if( n < QuizArray.length - 1){ // n should be below QuizArray.length - 1
        n++;
      loadData();  // upload next question Data.
      }
      else{ // If these is no more question to load
        box.style.display = 'none'; // hide the box that contains questions
        startButton.style.display = 'block'; // show start Quiz button
        popUp3.style.display = 'block'; // Third popUp will appear
        setTimeout(()=>{ // After a certain time this popup will be hidden
          popUp3.style.display = 'none';
        },3000); // 3000 meaning 3 seconds
      }
      
    }
    else{ // If answer is wrong 
      popUp2.style.display = 'block'; // second popUp will appear
      setTimeout(()=>{ // After a certain time this popUp will be hidden
      popUp2.style.display = 'none'; //
      },1500);
      box.style.display = 'none'; // the box that contains questions will be hidden
      startButton.style.display = 'block'; // start Quiz button will be visible.
      
    }
  }
}
/*
getData();
function getData(){
  for(z=0; z < QuizArray.length; z++) {
    let QuestionData = QuizArray[z];
    let question = QuestionData.question;
    let option  = QuestionData.option;
    let answer = QuestionData.answer;
    let type = QuestionData.type;
    
    for(a=0;a<option.length;a++){
      labelArray[a].htmlFor = `option${a}`;
      labelArray[a].textContent = option[a];
      inputArray[a].type = type;
      inputArray[a].id = `option${a}`;
      inputArray[a].value = option[a];
      inputArray[a].name = 'currentQuestionOptions';
    }
     submitButton.addEventListener('click',()=>{
     console.log('hello');
     console.log(answer);
     checkAnswer(answer);
     
    })
    break;
    
    
  };

}
 

 function checkAnswer (answer,){
  allInput.forEach((input)=>{
    if(input.type === 'radio'){
      const selectedRadio = document.querySelector('input[name="currentQuestionOptions"]:checked');
      if(selectedRadio.value === answer){
        popUp1.style.display = 'block';
        setTimeout(()=>{
        popUp1.style.display = 'none';
        },1500);
      }
      else{
        popUp2.style.display = 'block';
        setTimeout(()=>{
          popUp2.style.display = 'none';
          },1500
        );
      }
    }
    else if(input.type ==='checkbox'){
      const selectedCheckBoxes = document.querySelectorAll('input[name="currentQuestionOptions"]:checked');
      let selectedCheckBoxesData ='';
      selectedCheckBoxes.forEach((checkbox)=>{
        selectedCheckBoxesData += checkbox.value;
      })
      if(selectedCheckBoxesData === answer){
        popUp2.style.display = 'block';
        setTimeout(()=>{
        popUp2.style.display = 'none';
        },1500);
      }
      else{
        popUp2.style.display = 'block';
        setTimeout(()=>{
        popUp2.style.display = 'none';
        },1500);
      }
    }


  })}


const startQuizButton = document.querySelector('.startQuiz');
const firstBox = document.querySelector('.firstBox');
const secondBox = document.querySelector('.secondBox');
const thirdBox = document.querySelector('.thirdBox');
const fourthBox = document.querySelector('.fourthBox');
const fifthBox = document.querySelector('.fifthBox');
const sixthBox = document.querySelector('.sixthBox');
const seventhBox = document.querySelector('.seventhBox');
const eigthBox = document.querySelector('.eigthBox');
const ninthBox = document.querySelector('.ninthBox');
const tenthBox = document.querySelector('.tenthBox');

const popUp1 = document.querySelector('.rightAnswerPopup');
const popUp2 = document.querySelector('.wrongAnswerPopup');
const popUp3 = document.querySelector('.lastPopup');


const wrongCheckBox1 = document.querySelectorAll('.wrongCheckBox1');
const rightCheckBox1 = document.querySelector('.rightCheckBox1');
const wrongCheckBox2 = document.querySelectorAll('.wrongCheckBox2');
const rightCheckBox2 = document.querySelector('.rightCheckBox2');
const wrongCheckBox3 = document.querySelectorAll('.wrongCheckBox3');
const rightCheckBox3 = document.querySelector('.rightCheckBox3');
const wrongCheckBox4 = document.querySelectorAll('.wrongCheckBox4');
const rightCheckBox4 = document.querySelector('.rightCheckBox4');
const wrongCheckBox5 = document.querySelectorAll('.wrongCheckBox5');
const rightCheckBox5 = document.querySelector('.rightCheckBox5');
const wrongCheckBox6 = document.querySelectorAll('.wrongCheckBox6');
const rightCheckBox6 = document.querySelector('.rightCheckBox6');
const wrongCheckBox7 = document.querySelectorAll('.wrongCheckBox7');
const rightCheckBox7 = document.querySelector('.rightCheckBox7');
const wrongCheckBox8 = document.querySelectorAll('.wrongCheckBox8');
const rightCheckBox8 = document.querySelector('.rightCheckBox8');
const wrongCheckBox9 = document.querySelectorAll('.wrongCheckBox9');
const rightCheckBox9 = document.querySelector('.rightCheckBox9');
const wrongCheckBox10 = document.querySelectorAll('.wrongCheckBox10');
const rightCheckBox10 = document.querySelector('.rightCheckBox10');




startQuizButton.addEventListener('click',()=>{
  startQuizButton.style.display = 'none';
  firstBox.style.display = 'block';
});

rightCheckBox1.addEventListener('change',()=>{
  firstBox.style.display = 'none';
  secondBox.style.display = 'block';

  popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox1.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    firstBox.style.display = 'none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox2.addEventListener('change',()=>{
  secondBox.style.display = 'none';
  thirdBox.style.display = 'block';

   
  popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox2.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    secondBox.style.display ='none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox3.addEventListener('change',()=>{
  thirdBox.style.display = 'none';
  fourthBox.style.display ='block';

   popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox3.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    thirdBox.style.display = 'none';
    startQuizButton.style.display = 'block';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox4.addEventListener('change',()=>{
  fourthBox.style.display = 'none';
  fifthBox.style.display ='block';

   popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox4.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    fourthBox.style.display = 'none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox5.addEventListener('change',()=>{
  fifthBox.style.display = 'none';
  sixthBox.style.display = 'block';

   popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox5.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    fifthBox.style.display = 'none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox6.addEventListener('change',()=>{
  sixthBox.style.display = 'none';
  seventhBox.style.display = 'block';

  popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox6.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    sixthBox.style.display = 'none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox7.addEventListener('change',()=>{
  seventhBox.style.display = 'none';
  eigthBox.style.display = 'block';

  popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox7.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    seventhBox.style.display = 'none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox8.addEventListener('change',()=>{
  eigthBox.style.display = 'none';
  ninthBox.style.display = 'block';

   popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox8.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    eigthBox.style.display = 'none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox9.addEventListener('change',()=>{
  ninthBox.style.display = 'none';
  tenthBox.style.display = 'block';

   popUp1.style.display = 'block';
  setTimeout(()=>{
    popUp1.style.display = 'none';
  },1500);
})
wrongCheckBox9.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    ninthBox.style.display ='none';

    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },1500);
  })
});

rightCheckBox10.addEventListener('change',()=>{
  tenthBox.style.display = 'none';
  startQuizButton.style.display = 'block';
   popUp3.style.display = 'block';
  setTimeout(()=>{
    popUp3.style.display = 'none';
  },1500);
})
wrongCheckBox10.forEach((checkbox)=>{
  checkbox.addEventListener('change',()=>{
    startQuizButton.style.display = 'block';
    tenthBox.style.display = 'none';
    popUp2.style.display = 'block';
    setTimeout(()=>{
      popUp2.style.display = 'none';
    },3000);
  })
});*/

