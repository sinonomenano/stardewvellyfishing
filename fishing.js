function rand(min, max) {
  return min + Math.floor(Math.random() * (max - min));
}
function el(s) {
  return document.getElementById(s);
}
const fishData = {
    // 바다
    "pufferfish": { diff: 80, beh: "floater" },
    "anchovy": { diff: 30, beh: "dart" },
    "tuna": { diff: 70, beh: "smooth" },
    "sardine": { diff: 30, beh: "dart" },
    "mullet": { diff: 55, beh: "smooth" },
    "herring": { diff: 25, beh: "dart" },
    "eel": { diff: 70, beh: "smooth" },
    "octopus": { diff: 95, beh: "sinker" },
    "red-snapper": { diff: 40, beh: "mixed" },
    "squid": { diff: 75, beh: "sinker" },
    "sea-cucumber": { diff: 40, beh: "sinker" },
    "super-sea-cucumber": { diff: 80, beh: "sinker" },
    "flounder": { diff: 50, beh: "sinker" },
    "albコア": { diff: 60, beh: "mixed" },
    "halibut": { diff: 50, beh: "sinker" },
    // 강
    "bream": { diff: 35, beh: "smooth" },
    "smallmouth-bass": { diff: 28, beh: "mixed" },
    "rainbow-trout": { diff: 45, beh: "mixed" },
    "salmon": { diff: 50, beh: "mixed" },
    "walleye": { diff: 45, beh: "smooth" },
    "perch": { diff: 35, beh: "mixed" },
    "catfish": { diff: 75, beh: "mixed" },
    "pike": { diff: 60, beh: "dart" },
    "sunfish": { diff: 30, beh: "mixed" },
    "tiger-trout": { diff: 60, beh: "dart" },
    "shad": { diff: 45, beh: "smooth" },
    "lingcod": { diff: 85, beh: "mixed" },
    "dorado": { diff: 78, beh: "mixed" },
    // 호수
    "largemouth-bass": { diff: 50, beh: "mixed" },
    "carp": { diff: 15, beh: "mixed" },
    "bullhead": { diff: 46, beh: "smooth" },
    "sturgeon": { diff: 78, beh: "mixed" },
    "midnight-carp": { diff: 55, beh: "mixed" },
    "chub": { diff: 35, beh: "dart" },
    // 특수
    "ghostfish": { diff: 50, beh: "mixed" },
    "stonefish": { diff: 65, beh: "sinker" },
    "icepip": { diff: 85, beh: "dart" },
    "lava-eel": { diff: 90, beh: "mixed" },
    "sandfish": { diff: 65, beh: "mixed" },
    "scorpion-carp": { diff: 90, beh: "dart" },
    "woodskip": { diff: 50, beh: "mixed" },
    "void-salmon": { diff: 80, beh: "mixed" },
    "slimejack": { diff: 55, beh: "dart" },
    "lionfish": { diff: 50, beh: "smooth" },
    "blue-discus": { diff: 60, beh: "dart" },
    "stingray": { diff: 80, beh: "sinker" },
    // 야시장
    "midnight-squid": { diff: 55, beh: "sinker" },
    "spookfish": { diff: 60, beh: "dart" },
    "blobfish": { diff: 75, beh: "floater" },
    // 전설
    "crimsonfish": { diff: 95, beh: "mixed" },
    "angler": { diff: 85, beh: "smooth" },
    "legend": { diff: 110, beh: "mixed" },
    "glacierfish": { diff: 100, beh: "mixed" },
    "mutant-carp": { diff: 80, beh: "dart" }
};
const pondSize = 568;
window.addEventListener('load', function() {
  var mouseDown = false;
  window.addEventListener('mousedown', function(e) {
  // 만약 버튼(start)을 누른 게 아니라면 마우스 다운 상태를 true로 변경
  if (e.target.id !== 'start') {
    mouseDown = true;
  }
});
  window.addEventListener('mouseup', () => mouseDown = false);
document.getElementById('fish-preset').addEventListener('change', function() {
    const selected = fishData[this.value];
    if (selected) {
        document.getElementById('difficulty').value = selected.diff;
        document.getElementById('behavior').value = selected.beh;
    }
});
  var canvas = el('canvas');
  var ctx = canvas.getContext('2d');
  ctx.fillStyle = 'lightblue';
  ctx.lineWidth = 2;
  ctx.fillRect(6, 1, 32, pondSize);
  ctx.strokeRect(6, 1, 32, pondSize);

  var button = el('start');
  button.addEventListener('click', function() {

  button.disabled = true;
  var trapBobber = el('trap-bobber').checked;
  var leadBobber = el('lead-bobber').checked;
  var barbedHook = el('barbed-hook').checked;
  var treasureHunter = el('treasure-hunter').checked;
  var treasure = el('treasure').checked;

  var difficulty = parseInt(el('difficulty').value);
  var behavior = el('behavior').value;

  var barSize = 96 + 8 * parseInt(el('level').value);
  var barPos = pondSize - barSize;
  var barVel = 0;
  var fishPos = 508;
  var fishVel = 0;
  var fishBaseVel = 0;
  var fishTarget = (1 - difficulty / 100) * 548;
  var progress = 300;
  var fishingTime = 0;
  var inBarTime = 0;

  var interval = setInterval(function() {
    if (Math.random() < difficulty * (behavior === 'smooth' ? 0.005 : 0.00025) && (fishTarget === -1 || behavior !== 'smooth')) {
      var percent = Math.min(99, difficulty + rand(10, 45)) * 0.01;
      fishTarget = fishPos + rand(Math.ceil(-fishPos), Math.floor(pondSize - 20 - fishPos) * percent);
    }

    if (fishTarget != -1 && Math.abs(fishPos - fishTarget) > 3) {
      var fishAccel = (fishTarget - fishPos) / (rand(10, 30) + Math.max(0, 100 - difficulty));
      fishVel += (fishAccel - fishVel) / 5;
    } else if (behavior !== 'smooth' && Math.random() < 0.0005 * difficulty)
      fishTarget = fishPos + (Math.random() < 0.5 ? rand(-100, -51) : rand(50, 101))
    else
      fishTarget = -1;

    if (behavior === 'dart' && Math.random() < 0.001 * difficulty)
      fishTarget = fishPos + (Math.random() < 0.5 ? rand(-100 - difficulty * 2, -51) : rand(50, 101 + difficulty * 2))
    if (behavior === 'floater')
      fishBaseVel = Math.max(fishBaseVel - 0.01, -1.5);
    else if (behavior === 'sinker')
      fishBaseVel = Math.min(fishBaseVel + 0.01, 1.5);
    
    fishTarget = Math.max(-1, Math.min(fishTarget, pondSize - 20));
    fishPos = Math.max(0, Math.min(fishPos + fishVel + fishBaseVel, pondSize - 36));

    var wasInBar = (fishPos + 44 <= barPos + barSize || barPos >= pondSize - barSize - 4) && fishPos + 16 >= barPos;

    var bacc = mouseDown ? -0.25 : 0.25
    if (wasInBar) {
      bacc *= 0.6;
      progress += 2;
      if (barbedHook) {
        bacc *= 0.5;
        if (fishPos + 16 < barPos + barSize / 2)
          barVel -= 0.2;
        else
          barVel += 0.2;
      }
    } else if (!treasureHunter /* TODO add treasure check */) {
      if (trapBobber)
        progress -= 2;
      else
        progress -= 3;
    }
    progress = Math.max(0, Math.min(progress, 1000));
    barVel += bacc;
    barPos += barVel;
    // check for the bar hitting the edge
    if (barPos < 0) {
      barPos = 0;
      barVel = mouseDown ? 0 : -2/3 * barVel;
    } else if (barPos + barSize > pondSize) {
      barPos = pondSize - barSize;
      barVel = mouseDown ? 0 : (leadBobber ? -0.1 : -2/3) * barVel;
    }


    fishingTime++;
    if (wasInBar)
      inBarTime++;
    el('accuracy').innerText = `정확도: ${Math.round(100 * inBarTime / fishingTime)}%`;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'lightblue';
    ctx.fillRect(6, 1, 32, pondSize);
    ctx.strokeRect(6, 1, 32, pondSize);

    ctx.fillStyle = 'lime';
    if (!wasInBar)
      ctx.globalAlpha = 0.4;
    ctx.fillRect(6, 1 + barPos, 32, barSize);
    ctx.globalAlpha = 1;
    ctx.strokeRect(6, 1 + barPos, 32, barSize);

    if (progress >= 1000) {
      ctx.fillStyle = 'green';
      clearInterval(interval);
      button.disabled = false;
    } else if (progress <= 0) {
      ctx.fillStyle = 'red';
      clearInterval(interval);
      button.disabled = false;
    } else
      ctx.fillStyle = 'yellow';
    ctx.beginPath();
    ctx.ellipse(22, 25 + fishPos, 26, 13, Math.PI / 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

//    ctx.globalAlpha = 0.5;
//    ctx.fillStyle = 'red';
//    ctx.fillRect(60, 5 + fishPos, 40, 40);
//    ctx.globalAlpha = 1;

    ctx.fillStyle = 'lime';
    ctx.fillRect(50, (1000 - progress) * 0.57, 16, progress * 0.57);
  }, 16);
  });
});