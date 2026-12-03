const teams = [
    { name: "Detroit Lions", division: "NFC North", stadium: "Ford Field" },
    { name: "Green Bay Packers", division: "NFC North", stadium: "Lambeau Field" },
    { name: "Chicago Bears", division: "NFC North", stadium: "Soldier Field" },
    { name: "Minnesota Vikings", division: "NFC North", stadium: "U.S. Bank Stadium" },

    { name: "Dallas Cowboys", division: "NFC East", stadium: "AT&T Stadium" },
    { name: "Philadelphia Eagles", division: "NFC East", stadium: "Lincoln Financial Field" },
    { name: "New York Giants", division: "NFC East", stadium: "MetLife Stadium" },
    { name: "Washington Commanders", division: "NFC East", stadium: "Northwest Stadium" },

    { name: "San Francisco 49ers", division: "NFC West", stadium: "Levi's Stadium" },
    { name: "Seattle Seahawks", division: "NFC West", stadium: "Lumen Field" },
    { name: "Los Angeles Rams", division: "NFC West", stadium: "SoFi Stadium" },
    { name: "Arizona Cardinals", division: "NFC West", stadium: "State Farm Stadium" },

    { name: "Atlanta Falcons", division: "NFC South", stadium: "Mercedes-Benz Stadium" },
    { name: "New Orleans Saints", division: "NFC South", stadium: "Caesars Superdome" },
    { name: "Tampa Bay Buccaneers", division: "NFC South", stadium: "Raymond James Stadium" },
    { name: "Carolina Panthers", division: "NFC South", stadium: "Bank of America Stadium" }
];

const teamList = document.getElementById("teamList");
const teamSearch = document.getElementById("teamSearch");

function displayTeams(teamArray) {
    teamList.innerHTML = "";

    teamArray.forEach(function(team) {
        const card = document.createElement("div");

        card.className = "team-card";

        card.innerHTML = `
            <h3>${team.name}</h3>
            <p><strong>Division:</strong> ${team.division}</p>
            <p><strong>Stadium:</strong> ${team.stadium}</p>
        `;

        teamList.appendChild(card);
    });

    if (teamArray.length === 0) {
        teamList.innerHTML = "<p>No teams found.</p>";
    }
}

teamSearch.addEventListener("input", function() {
    const searchText = teamSearch.value.toLowerCase();

    const filteredTeams = teams.filter(function(team) {
        return team.name.toLowerCase().includes(searchText);
    });

    displayTeams(filteredTeams);
});

displayTeams(teams);
