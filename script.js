const list = document.querySelector('.characters-list');
const request = new XMLHttpRequest();
request.open('GET', 'characters.json');
request.send();

request.onload = () => {
    const data = JSON.parse(request.response);
    data.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${item.person_photo}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.occupation}</p>
            <span>Возраст: ${item.age}</span>`;
        list.append(card);
    });
};
const bioRequest = new XMLHttpRequest();
bioRequest.open('GET', 'bio.json');
bioRequest.send();

bioRequest.onload = () => {
    const bioData = JSON.parse(bioRequest.response);
    console.log('--- Мои даные  ---');
    console.log(bioData);
};