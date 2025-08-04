function friendship() {
    let result = Math.floor(Math.random() * 100) + 1;
    if (result <= 100 && result >= 80) {
        return `Your score is ${result}%
             Best Friends`;
    }

    else if (result < 80 && result >= 50) {
        return `Your score is ${result}% 
            Good Friends`;
    }
    else if (result < 50 && result >= 30) {
        return ` Your score is ${result}%
          Avearge Friends`;
    }
    else {
        return `Your score is ${result}% 
            Weak Friends`;
    }

}

function check(callBack) {
    let uname = document.getElementById("yourname").value.length;
    let fname = document.getElementById("friendname").value.length;
    if (uname > 2 && fname > 2) {
        let check = callBack()
        document.getElementById("finalresult").innerHTML = check;
    }
    else {
        document.getElementById("finalresult").innerHTML = "Enter Correct name";
    }

}