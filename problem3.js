//problem-3

function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  const team1Score = player1.foul + player1.cardY + player1.cardR;
  const team2Score = player2.foul + player2.cardY + player2.cardR;

  if (team1Score>team2Score) {

    return player2.name;

  } else if (team1Score === team2Score) {

    return "Tie";
  }

  return player1.name;
}

//console.log(bestTeam(
//        { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//        { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
//    )
//);
