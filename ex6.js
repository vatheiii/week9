function challenge6 (votes) {
    let voteCount = {};
    for (let i = 0; i < votes.length; i++) {
        let candidate = votes[i];
        if (voteCount[candidate]) {
            voteCount[candidate]++;
        } else {
            voteCount[candidate] = 1;
        }
    }
    let winners = [];
    let maxVotes = 0;
    if (votes.length === 0) {
        return "There are no votes yet.";
    }
    for (let candidate in voteCount) {
        if (voteCount[candidate] > maxVotes) {
            maxVotes = voteCount[candidate];
            winners = [candidate];
        }
        else if (voteCount[candidate] === maxVotes) {
            winners.push(candidate);
        }
    }
    if (winners.length === 1) {
        return winners[0] + " is the winner";
    } else {
        return winners.join(" and ") + " are both winners";
    }
}
console.log(challenge6(['A', 'B', 'A', 'C', 'B', 'A']));