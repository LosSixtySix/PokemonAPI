import { GetPokemonInfo } from "./service.js";

const RenderPokemon = async (pokeName) =>{
    //const container = document.getElementById("")
    //container.replaceChildren()

    const pokemonJson = await GetPokemonInfo(pokeName);

    const pokeAbilities = pokemonJson.abilities;
    const pokeId = pokemonJson.id
    const pokemon = pokemonJson.species.name

    const cardContainer = document.getElementById(`MainContainer`)
    
    const card = document.createElement(`div`)
    card.classList.add(`card`)

    const title = document.createElement(`h3`)
    title.id = `cardTitle`
    title.textContent = pokemon
    card.appendChild(title)

    const cardText = document.createElement(`div`)
    cardText.classList.add(`card-text`)

    const cardPokeId = document.createElement(`p`)
    cardPokeId.classList.add(`idSection`)
    cardPokeId.textContent = `ID: ${pokeId}`
    cardText.appendChild(cardPokeId)

    pokeAbilities.forEach(ability => {
        const cardPokeAbilities = document.createElement(`p`)
        cardPokeAbilities.classList.add(`abilitySection`)
        cardPokeAbilities.textContent = `Ability: ${ability.ability.name}`
        cardText.appendChild(cardPokeAbilities)
    });

    card.appendChild(cardText)

    cardContainer.appendChild(card)

    console.log(pokemon)
    console.log(pokeId)
    console.log(pokeAbilities)
}

const buildNavForm = () =>{
    var FormContainer = document.getElementById("navContainer");

    var searchPokemonForm = document.createElement("form");
    searchPokemonForm.id = "searchPokemonForm";
    searchPokemonForm.action = "./index.html";

    function handleForm(event){
        event.preventDefault()
        const children = searchPokemonForm.children

        var searchName = ``
        for(const child of children){
            if (child.id === `pokeNameInput`){
                if(child.value != undefined)
                {
                    searchName = child.value
                }
            }
        }
        RenderPokemon(searchName)
    }
    searchPokemonForm.addEventListener(`submit`,handleForm);

    const pokeLabel = document.createElement(`label`)
    pokeLabel.htmlFor = `pokeNameInput`
    pokeLabel.textContent = `Pokemon Name Input`

    const pokeNameInput = document.createElement(`input`)
    pokeNameInput.type = `text`
    pokeNameInput.id = `pokeNameInput`

    const submitButton = document.createElement(`input`)
    submitButton.type =`submit`
    submitButton.id = `submit`
    submitButton.value = `Search Pokemon`

    searchPokemonForm.appendChild(pokeLabel)
    searchPokemonForm.appendChild(pokeNameInput)
    searchPokemonForm.appendChild(submitButton)

    FormContainer.appendChild(searchPokemonForm)
}
buildNavForm()