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
  cookie: "lights",
  music: "christmas",
  treeImg: "Tree",
};
export function showChristmas() {
  const christmas = document.getElementById("christmas");

  if (!christmasIcon) {
    console.error("Christmas icon wasn't found");
    return;
  }

  const christmasIcon = document.createElement("div");
  christmasIcon.className = "christmas-icon";

  const words = document.createElement("h6");
  words.innerText = "Christmas level";
  words.className = "christmas-words";

  christmas.append(christmasIcon);
  words.append(christmasIcon);

  christmas.addEventListener("click", () => {
    christmas.remove();
    startGame("Christmas");
  });
}
