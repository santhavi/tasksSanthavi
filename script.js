// button oda element ah edukkurom
let createbtn = document.getElementById("createbtn");
//enna action pannanum event
createbtn.addEventListener("click",()=>{
    //formcontainer oda element ah edukkurom
    let formcontainer = document.getElementById("formcontainer");
    //formcontainer oda content ah clear pannanum
    formcontainer.innerHTML ="";
    //formcontainer oda element ah create pannanum
    let heading = document.createElement("h3");
    heading.textContent="Enter Details";
    let nameInput=document.createElement("input");
    nameInput.type="text";
    //name vaangurom
    nameInput.placeholder="Enter your name";
    nameInput.id="name";
    let ageInput=document.createElement("input");
    //age vaangurom
    ageInput.type="number";
    ageInput.placeholder="Enter your Age:";
    ageInput.id="age";
    //email vaangurom
    let emailInput=document.createElement("input");
    emailInput.type="email";
    emailInput.placeholder="Enter your Email-id:";
    emailInput.id="email";
    //print button create pannanum
    let printbtn=document.createElement("button");
    printbtn.textContent="Print";
    //linebreak pakkathula varama keela poga
    let br1 = document.createElement("br");
    let br2 = document.createElement("br");
    let br3 = document.createElement("br");
    let br4 = document.createElement("br");

    //ella element um formcontainer oda child ah append pannanum
    formcontainer.appendChild(heading);
    formcontainer.appendChild(nameInput);
    formcontainer.appendChild(br1);
    formcontainer.appendChild(ageInput);
    formcontainer.appendChild(br2);
    formcontainer.appendChild(emailInput);
    formcontainer.appendChild(br3);
    formcontainer.appendChild(printbtn);
    formcontainer.appendChild(br4);

    //print button click panna enna nadakkum nu solrom
    printbtn.addEventListener("click", ()=>{

        //name, age, email vaangurom
        let name = nameInput.value;
        let age = ageInput.value;
        let email = emailInput.value;

        //output element ah edukkurom
        let output = document.getElementById("output");
        //output element oda content ah update pannanum
        output.innerHTML=`
        <p>Student name: ${name}</p>
        <p>Student age: ${age}</p>
        <p>Student email: ${email}</p>
        `;
    });
});