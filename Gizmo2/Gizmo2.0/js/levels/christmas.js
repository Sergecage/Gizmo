export const Christmas = {
  background: {
    layer1: "game-beta/assets/img/SnowHouse4.png",
    layer2: "game-beta/assets/img/SnowTree.png",
    layer3: "",
    layer4: "",
  },
  lightsInterval: 3000,
  enemy: "none",
  cookieGoal: 10,
  collectible: "lights",
  music: "christmas",
  treeImg: "Tree",
};
export function showChristmas() {
  const christmasContainer = document.createElement("div");
  christmasContainer.className = "christmas-container";

  const christmas = document.getElementById("christmas");

  const christmasWords = document.createElement("h3");
  christmasWords.className = "christmas-words";
  christmasWords.innerText = "Winter Level";

  christmasContainer.append(christmas, christmasWords);

  if (!christmasIcon) {
    console.error("Christmas icon wasn't found");
    return;
  }

  christmasContainer.addEventListener("click", () => {
    christmasContainer.remove();
    startGame("Christmas");
  });
}
