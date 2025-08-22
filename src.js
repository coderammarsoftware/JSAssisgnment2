//Mark Sheet
let eng = 85;
let math = 90;
let sci = 80;
let comp = 95;
let urdu = 70;
let total = eng + math + sci + comp + urdu;
let per = (total / 500) * 100;
let grade;

if (per >= 80) grade = "A+";
else if (per >= 70) grade = "A";
else if (per >= 60) grade = "B";
else if (per >= 50) grade = "C";
else grade = "Fail";

document.getElementById("marks").innerHTML = `
      Eng: ${eng}, Math: ${math}, Sci: ${sci}, Comp: ${comp}, Urdu: ${urdu} <br><br>
      <b>Total:</b> ${total}/500 <br>
      <b>Percent:</b> ${per.toFixed(2)}% <br>
      <b>Grade:</b> ${grade}
`;

//question TWO

// Mobile Filter JS App
const mobiles = {
  Samsung: ["S23", "A54", "Note20"],
  Apple: ["iPhone14", "iPhone13", "iPhoneSE"],
  Xiaomi: ["Note12", "Mi11", "PocoX5"],
};

// load models when brand is selected
function loadModels() {
  let brand = document.getElementById("brand").value; 
  let model = document.getElementById("model"); 

  model.innerHTML = "<option>Select Model</option>"; 

  if (brand) {
    let models = mobiles[brand];
    for (let i = 0; i < models.length; i++) {
      model.innerHTML += "<option>" + models[i] + "</option>";
    }
  }
}

// show bla
function showChoice() {
  let brand = document.getElementById("brand").value;
  let model = document.getElementById("model").value;
  document.getElementById("output").innerHTML =
    brand && model ? `You chose: <p>${brand}  ${model}</p>` : "pick both";
}
