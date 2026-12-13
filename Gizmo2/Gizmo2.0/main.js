import { Player } from "./js/player.js";
import { InputHandler } from "./js/input.js";
import { Background } from "./js/background.js";
import {
  FlyingEnemy,
  GroundEnemy,
  CrawlingEnemy,
  EvilGreml,
} from "./js/enemies.js";
import { UI } from "./js/UI.js";
import { Music } from "./js/music.js";
import { Cookie } from "./js/cookie.js";
import { showPop } from "./js/popUp.js";
import { LevelOne } from "./js/levels/levelOne.js";
import { Christmas, showChristmas } from "./js/levels/christmas.js";
import { MobileControls } from "./js/mobileControls.js";
import { updateOrientation } from "./js/orientation.js";

const levels = {
  1: LevelOne,
  //2: levelTwo,
  //3: levelThree,
  christmas: Christmas,
};

window.addEventListener("load", function () {
  updateOrientation();
  const canvas = document.getElementById("game-canvas-1");
  const ctx = canvas.getContext("2d");
  canvas.width = 1200;
  canvas.height = 750;

  class Game {
    constructor(width, height, level = null) {
      this.width = width;
      this.height = height;
      this.level = level;
      this.groundMargin = 0;
      this.speed = 1;
      this.maxSpeed = 3;
      this.background = new Background(this, level?.background);
      this.player = new Player(this);
      this.input = new InputHandler(this);
      this.mobileControls = new MobileControls(this.input);
      this.UI = new UI(this);
      this.music = new Music(this, level?.music);
      this.enemies = [];
      this.particles = [];
      this.cookies = [];
      this.cookieGoal = level?.cookieGoal ?? null;
      this.collectedCookies = 0;
      this.collisions = [];
      this.enemyTimer = 0;
      this.enemyInterval = level?.enemyInterval ?? 3000;
      this.debug = false;
      this.score = 0;
      this.winScore = 10;
      this.fontColor = "orange";
      this.time = 0;
      this.maxTime = 100000;
      this.gameOver = false;
      this.lives = 3;
      this.player.currentState = this.player.states[0];
      this.player.currentState.enter();
      this.cookieTimer = 0;
      this.cookieInterval = 5000;
    }
    update(deltaTime) {
      this.time += deltaTime;
      if (this.time > this.maxTime) this.gameOver = true;
      this.background.update();
      this.player.update(this.input.keys, deltaTime);

      if (this.enemyTimer > this.enemyInterval) {
        this.AddEnemy();
        this.enemyTimer = 0;
      } else {
        this.enemyTimer += deltaTime;
      }
      if (
        this.cookieTimer > this.cookieInterval &&
        (this.cookieGoal === null || this.collectedCookies < this.cookieGoal)
      ) {
        this.cookies.push(new Cookie(this));
        this.cookieTimer = 0;
      } else {
        this.cookieTimer += deltaTime;
      }

      this.enemies.forEach((enemy) => {
        enemy.update(deltaTime);
      });
      this.cookies.forEach((cookie) => {
        cookie.update(deltaTime);
      });
      this.particles.forEach((particle, index) => {
        particle.update();
      });
      this.collisions.forEach((collision, index) => {
        collision.update();
        if (collision.markedForDeletion) this.collisions.splice(index, 1);
      });
      this.particles = this.particles.filter(
        (particle) => !particle.markedForDeletion,
      );
      this.enemies = this.enemies.filter((enemy) => !enemy.markedForDeletion);
      this.collisions = this.collisions.filter(
        (collision) => !collision.markedForDeletion,
      );
      this.music.update();
      this.cookies = this.cookies.filter((cookie) => !cookie.markedForDeletion);
    }
    draw(context) {
      this.background.draw(context);
      this.cookies.forEach((cookie) => {
        cookie.draw(context);
      });
      this.player.draw(context);
      this.enemies.forEach((enemy) => {
        enemy.draw(context);
      });
      this.particles.forEach((particle) => {
        particle.draw(context);
      });
      this.UI.draw(context);
      this.music.draw(context);
    }
    AddEnemy() {
      if (this.level?.enemy === "evilGreml") {
        const image = document.getElementById(this.level.enemyImage);
        this.enemies.push(new EvilGreml(this, image));
        return;
      }
      if (this.speed > 0 && Math.random() < 0.5)
        this.enemies.push(new GroundEnemy(this));
      else if (this.speed > 0) this.enemies.push(new CrawlingEnemy(this));
      this.enemies.push(new FlyingEnemy(this));
    }
    finishGame() {
      this.gameOver = true;
    }
  }

  let game = new Game(canvas.width, canvas.height);
  let lastTime = 0;
  let gameStarted = false;

  const animate = (timeStamp) => {
    const deltaTime = Math.min(timeStamp - lastTime, 100);
    lastTime = timeStamp;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    game.update(deltaTime);
    game.draw(ctx);
    if (!game.gameOver) requestAnimationFrame(animate);
  };
  function startGame(levelNumber) {
    if (gameStarted) return;
    gameStarted = true;
    let selectedLevel = null;
    if (levelNumber !== "hardcore") {
      selectedLevel = levels[levelNumber];
    }

    game.music.destroy();
    game = new Game(canvas.width, canvas.height, selectedLevel);
    game.music.play();
    lastTime = performance.now();
    requestAnimationFrame(animate);
  }
  game.draw(ctx);
  showPop(startGame);
  showChristmas(startGame);
});
