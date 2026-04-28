const listChampions = document.getElementById('champion-list');
const searchInput = document.getElementById('search');

let allChampions = [];
let currentVersionGlobal = '';

async function searchChampions(){
    const res = await fetch('https://ddragon.leagueoflegends.com/api/versions.json');
    const versionsData = await res.json();
    const currentVersion = versionsData[0];

    const championsRes = await fetch(`https://ddragon.leagueoflegends.com/cdn/${currentVersion}/data/pt_BR/champion.json`);
    const championsData = await championsRes.json();

    const champions = Object.values(championsData.data);

     allChampions = champions;
     currentVersionGlobal = currentVersion;

    renderChampions(champions, currentVersion);

}

function renderChampions(champions, currentVersion) {
     listChampions.innerHTML = '';

     champions.forEach(champion =>{
        const cardChampion = document.createElement('div');
        cardChampion.classList.add('card-champion');
        const championName = champion.name;
        const nameText = document.createElement('h2');
        const imageURL = `https://ddragon.leagueoflegends.com/cdn/${currentVersion}/img/champion/${champion.image.full}`;
        const descriptionChampion = champion.blurb;

        const img = document.createElement('img');
        img.src = imageURL;
        img.alt = championName;

        const championTitle = champion.title;
        const titleText = document.createElement('h3');
        const descriptionText = document.createElement('p');

        
       
       titleText.textContent = championTitle;
        nameText.textContent = championName;
        descriptionText.textContent = descriptionChampion;
        
        listChampions.appendChild(cardChampion);
        cardChampion.appendChild(img);
        cardChampion.appendChild(nameText);
        cardChampion.appendChild(titleText);
        cardChampion.appendChild(descriptionText);
    }) 
}

searchInput.addEventListener('input', () => {
    const searchValue = searchInput.value.toLowerCase();

    const filteredChampions = allChampions.filter(champion => champion.name.toLowerCase().includes(searchValue));

    renderChampions(filteredChampions, currentVersionGlobal);

    
});


searchChampions();