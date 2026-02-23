let herois = [
  ["Cyberion", 10500],
  ["Nocturnus", 9500],
  ["Spectral", 8000],
  ["Pyron", 7500],
  ["Arkanor", 6000]
]

let niveis = ["Ferro", "Bronze", "Prata", "Ouro", "Platina", "Ascendente", "Imortal", "Radiante"]

for (let i = 0; i < herois.length; i++) {
  let nivel = ""
  if (herois[i][1] < 1000) {
    nivel = niveis[0]
  } else if (herois[i][1] >= 1001 && herois[i][1] <= 2000) {
    nivel = niveis[1]
  } else if (herois[i][1] >= 2001 && herois[i][1] <= 5000) {
    nivel = niveis[2]
  } else if (herois[i][1] >= 5001 && herois[i][1] <= 7000) {
    nivel = niveis[3]
  } else if (herois[i][1] >= 7001 && herois[i][1] <= 8000) {
    nivel = niveis[4]
  } else if (herois[i][1] >= 8001 && herois[i][1] <= 9000) {
    nivel = niveis[5]
  } else if (herois[i][1] >= 9001 && herois[i][1] <= 10000) {
    nivel = niveis[6]
  } else if (herois[i][1] >= 10001) {
    nivel = niveis[7]
  }
  console.log(`O herói ${herois[i][0]} está no nível de ${nivel}.`)
}