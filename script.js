function calculateBMI(){

let age=document.getElementById("age").value;
let gender=document.getElementById("gender").value;
let height=document.getElementById("height").value;
let weight=document.getElementById("weight").value;

if(age=="" || gender=="" || height=="" || weight==""){

alert("Please fill all fields");
return;

}

let h=height/100;

let bmi=(weight/(h*h)).toFixed(2);

let status="";

if(bmi<16)
status="Severe Thinness";

else if(bmi<17)
status="Moderate Thinness";

else if(bmi<18.5)
status="Mild Thinness";

else if(bmi<25)
status="Normal";

else if(bmi<30)
status="Overweight";

else if(bmi<35)
status="Obese Class I";

else if(bmi<40)
status="Obese Class II";

else
status="Obese Class III";

document.getElementById("result").innerHTML=
`
Age : ${age}<br>
Gender : ${gender}<br>
BMI : ${bmi}<br>
Category : ${status}
`;

}