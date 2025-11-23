console.log("working");
function appendToDisplay(a){
    document.getElementById("display").value +=a

    console.log(a);
    
}

function calculate(){

    let mystr=document.getElementById(`display`).value
    let sol=(eval(mystr))
    document.getElementById(`display`).value=sol


}

function allclear (){
    document.getElementById(`display`).value=""
}

function clearlastindex(){
    let displayVal=document.getElementById('display').value
    res= displayval.slice(0,-1);
    document.getElementById('display').value=res
}

// function appendToDisplay(a){
//     document.getElementById("display").innerText += a
// }


// function calculate(){
//     let myStr = document.getElementById("display").innerText
//     let sol = eval(myStr)
//     document.getElementById("display").innerText = sol
// }

// function allClear (){
//     document.getElementById("display").innerText=""
// }

// function clearLastIndex (){
   
//     let displayVal = document.getElementById("display").innerText
//    res = displayVal.slice(0,-1);
//     document.getElementById("display").innerText=res
// }



