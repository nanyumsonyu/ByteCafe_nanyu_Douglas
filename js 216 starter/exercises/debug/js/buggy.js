// Bill Splitter – Part 9 Debug Clinic. This file contains bugs!

const tips = [0, 10, 15, 20];
let selectedTip = 0;

const tipBox = document.querySelector('#tips');
//fix 5 missing l
const billInput = document.querySelector('#bill');
const peopleInput = document.querySelector('#people');
const result = document.querySelector('#result');

// Create one button per tip
//fix 11 removing = sign
for (let i = 0; i < tips.length; i++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tip-btn';
  button.dataset.tip = tips[i];
  button.textContent = `${tips[i]}%`;
  tipBox.append(button);
}

// Remember which tip was clicked
//fix 2
document.querySelectorAll('.tip-btn').forEach((el)=>{

  el.addEventListener('click', (event) => {
  selectedTip = Number(event.target.dataset.tip);
  for (const b of tipBox.querySelectorAll('.tip-btn')) {
    b.classList.toggle('selected', b === event.target);
  }
})
})

// Round to whole shillings
//fix 7 removing curly brackets
const round = (x) =>  Math.round(x) ;

const formatKsh = (amount) => `KSh ${amount.toLocaleString('en-KE')}`;

//fix 3 missing e
document.querySelector('#split-form').addEventListener('submit', (event) => {
  //fix 4 prevent default
  event.preventDefault();
  //fix 10 wrapping bilInput with number
  const bill = Number(billInput.value);
  let people = Number(peopleInput.value);

  //fix 8 if statement condition
  if (!people || people<1) {
    result.textContent = 'Please enter at least 1 person.';
    return;
  }

  //fix 6 let
  let total = 0;
  total = bill + bill * selectedTip / 100;
  const each = round(total / people);

  //fix 9 capitalize Html
  result.innerHTML = `Total with ${selectedTip}% tip: ${formatKsh(total)} – each person pays ${formatKsh(each)}`;
});
