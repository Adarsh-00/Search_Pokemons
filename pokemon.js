// const api = https://pokeapi.co/api/v2/pokemon/${pokiName}

async function getPokemon() {
    let pokeName = document.getElementById('pokemonName').value;


    fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`)
    .then(res => res.json())
    .then(data => {
        document.getElementById('poke').src = data.sprites.front_default;
        document.getElementById('name').textContent = data.name;
        document.getElementById('poke').style.display = 'block';
    })
    .catch(
        (err) => {
            document.getElementById('poke').src = '#';
            document.getElementById('name').textContent = 'No Pokemon Found With This Name';
            console.log('No Pokemon Found With This Name:', err)
        }
    );
}