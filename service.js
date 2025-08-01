
export const GetPokemonInfo = async (pokeName) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokeName}`

    const httpresponse = await fetch(url)
    return await httpresponse.json()
}