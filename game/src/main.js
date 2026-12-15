// Twin Peeks entry point. Boots to the menu; a ?shot= parameter
// stages a real mid-game moment so screenshots show the game itself
// (markers on found differences, several still unfound, counters live).
import { showMenu, showLevels, startLevel } from './game.js';
import { LEVELS } from './scenes.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

function stageShot(name) {
  if (name === 'menu') {
    showMenu();
  } else if (name === 'levels') {
    showLevels();
  } else if (name === 'play') {
    // Sunny Park, three found, two still hiding, clock ticking down.
    startLevel(0, {
      found: LEVELS[0].diffs.slice(0, 3).map((d) => d.id),
      seconds: 96, hearts: 3, hints: 2, combo: 3, freeze: true,
    });
  } else if (name === 'market') {
    // Night Market mid-hunt: four lantern-lit finds, three to go.
    startLevel(4, {
      found: LEVELS[4].diffs.slice(0, 4).map((d) => d.id),
      seconds: 74, hearts: 2, hints: 1, combo: 4, mistakes: 1, freeze: true,
    });
  } else if (name === 'forest') {
    startLevel(5, {
      found: LEVELS[5].diffs.slice(0, 3).map((d) => d.id),
      seconds: 121, hearts: 3, hints: 3, combo: 2, freeze: true,
    });
  } else {
    showMenu();
  }
}

if (shot) stageShot(shot);
else showMenu();
