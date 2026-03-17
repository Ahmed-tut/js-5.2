function major(){
    let n1 =document.getElementById("num1").value;
    let n2 =document.getElementById("num2").value;
    document.getElementById("output").innerHTML = mayor(n1,n2);
    
    
}

  function mayor(a,b){
        let result;
        if(a>b){
            result = a;
        }else{
            result = b;
            
        }
        return result;


}
