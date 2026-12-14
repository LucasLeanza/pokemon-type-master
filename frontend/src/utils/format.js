// "charizard" -> "Charizard"
export function formatName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

//6 -> "#006"

export function formatPokedexNumber(number){
  return `#${String(number).padStart(3, '0')}`
}