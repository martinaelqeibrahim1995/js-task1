function convertValue(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if(dollar==""){
        result.innerHTML = "Enter Value";
        return false;
    }else if (isNaN(dollar)){
        result.innerHTML = "Enter Number Not Text";
        return false;
    }else if (dollar<0){
        result.innerHTML = "Enter Postive Number";
        return false;
    }else if (dollar==0){
        result.innerHTML = "Enter Number Than Zero";
        return false;
    }else {
        result.innerHTML = dollar * 60 + "Egyption Pound";
        return false;
    }
}