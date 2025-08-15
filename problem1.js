//problem-1

function totalFine(fare) {
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    }

    let surCharge = fare * (20 / 100);
    let extraCharge = 30;

    let fine =fare + surCharge + extraCharge;

    return fine;
}

//let charge = totalFine(552);
//console.log(charge);
