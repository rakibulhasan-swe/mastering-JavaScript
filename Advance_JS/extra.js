function outer(){
    return inner;

    function inner(){
        console.log(10);
    }
}

var c = outer();

c();