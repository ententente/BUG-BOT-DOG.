// rotated text
var container = document.querySelector('.rotatedText');

if (container) {
  var lines = container.innerHTML.split('<br>');
  container.innerHTML = lines
    .map(function(line, i) {
      return '<span class="line" style="transform: rotate(' + (Math.random()*2-2).toFixed(0) + 'deg); display: inline-block;">' + line + '</span>';
    })
    .join('<br>');
}

// draggability      
$(document).ready(function() {
  $('#divContainer').draggable();
});

// typed text - multiple characters
var typewriterData = {
  DOG: {
    text: [
      "Dog never thought he could he would drum, but maybe he overcame some sort of trauma. He doesn't know",
      "too much about expressing himself maybe, uses drumsticks instead. Someday his dream is to move to a historically rich city,",
      "being on the road doesn't give him too much opportunity to be good at what he's doing. His style is on point tho. He would", 
      "like to focus more on that instead of listening to the whining of his fellow bandmates.<b>Is this not pushing ourselves?</b>",
      "<b>Don't whine about it, be happy with what you're part of something bigger.</b> <i>How big is this thing exactly?</i>", 
      "His favourite artist is Hermeto Pascoal. Someday he'll meet the other 57 people who know his work.",
      "They will rent a small hostel and hold a conference in the breakfast room. He lived in a remote forest for some time, but he",
      "doesn't talk too much about it. <i>Leaving some mystery to a band member is important bot said.</i> Dog has a sister",
      "but she doesn't have the same nose as he does."
    ],
    state: { iSpeed: 100, iIndex: 0, iArrLength: 0, iScrollAt: 20, iTextPos: 0, sContents: '', iRow: 0, timeoutId: null }
  },
  BOT: {
    text: [
      "<b>BOT</b>",
      "Since bot had started to train their voice, their whole body had started to shrink. Just slightly.",
      "Did they have to give parts of them up, to get some agency back? Equilibrium is my best guess.",
      "Had a band once called yellow thief. More of a coverband, nothing very original. But this band has been", 
      "only originals, they specifically avoid covering anything. So don't try to request something. <i>One time</I>",
      "<I>at a show someone in the crowd asked them to play something from Radiohead.<i><u>Yeah don't do that.</u>", 
      "<I>Bot threw the microphone at the person who asked.</i><b>No I just suggested that they want the songs<b>",
      "<b>of a different band so bad that they should do it themselves.</b><s>You didn't suggest you screamed.</s>",
      "<b>Get over it.</b> Seems to be important to them.<b>It is, always has been. This what it's all about</b>",
      "<b>for me. Stupid observation.</b>  Bot loves to stagedive at shows. And is spectacularly bad at it at that.",
    ],
    state: { iSpeed: 100, iIndex: 0, iArrLength: 0, iScrollAt: 20, iTextPos: 0, sContents: '', iRow: 0, timeoutId: null }
  },
  BUG: {
    text: [
      "Originally bug had wanted to be a bassist. But what's a band without a guitarist.",
      "This is why she only wants her picture taken with a bass in hand. <b>Fucking purist</b>",
      "<b>Just admit you will fill the gap no matter what it takes to be in a band.</b>",
      "<b>Just so that the fucking lamp won't take her place.</b>",
      "<u>But that's a lie.</u> <i>I suppose</I>. There seems to, be some sort of strange",
      "thing going one between lamp and bug. <u>How is this relev,ant to the band and to what",
      "we do.</u> Isn't anything personal related to your artistic output? <b>Shut up.</b>  Lamp",
      "was there during their founding, her style has for sure influenced bugs way of playing the guitar.",
      "<s> Isn't it all the same? </s> <i> What is the same? What are you getting at, is this some symbolism",
      "in the mundane you're trying to find again?</i> <s>Nothing exists in a vacuum, what you do is always",
      "influenced by what and who is around you, but its still your work.</s> <b>This is just a strategy to",
      "explain your way of writing for songs isn't it? Because you kind of steal words and thoughts. And",
      "hide it behind observation.</b>  <i>And bug doesn't?</i><u>?!? has a point.</u><i>If she takes impulses from",
      "someone else, how is that any different from what I do? </i><b>At least she has a skill, at least she plays an", 
      "instrument. At least she's making something physical.</b>  <s> And Writing isn't?</s>  <b>Don't you agree",
      "that it feels different. What you're doing is a lot more literal. I'm just saying.</b>",
      "Bugs favorite food is anything with apples. <u>How come this also be relevant??</u>"
    ],
    state: { iSpeed: 120, iIndex: 0, iArrLength: 0, iScrollAt: 20, iTextPos: 0, sContents: '', iRow: 0, timeoutId: null }
  },
  SPACE1: {
    text: [
      "Throw yourself off the edge of a cliff, will you?",
      "Not to finish anything off.",
      "But because you had never seen an open space like that before.",
      "ENDLESS.",
      "And you wanted to feel it engulf you. Swallow infinity.",
      "I fall as I write this."
    ],
    state: { iSpeed: 120, iIndex: 0, iArrLength: 0, iScrollAt: 20, iTextPos: 0, sContents: '', iRow: 0, timeoutId: null }
  },
  SPACE2: {
    text: [
      "I for my part write like I bleed every month.",
      "With pain that replenishes. I am the ENDLESS space.",
      "Ive walked with some beautiful men in the course of my life",
      "and have become many. Multiple even.",
      "Sometimes we don't want what we wanted and sometimes we do.",
      "Sometimes we just don't know.",
      "Every time im pushed down I stand up and take more.",
      "But you know.",
      "Someday id like very much to not be pushed down anymore."
    ],
    state: { iSpeed: 120, iIndex: 0, iArrLength: 0, iScrollAt: 20, iTextPos: 0, sContents: '', iRow: 0, timeoutId: null }
  },
  SPACE3: {
    text: [
      "I wait for the day I'd have completely unlearnt fear.",
      "I want to live somewhere,",
      "be someone to whom space is inherent. A given.",
      "Whenever I reclaim space I'm scared that it might be provisional",
      "and that I'd have to give it back one day.",
      "What did they receive from putting me in my place.",
      "Did they ever have the chance to get theirs?"
    ],
    state: { iSpeed: 120, iIndex: 0, iArrLength: 0, iScrollAt: 20, iTextPos: 0, sContents: '', iRow: 0, timeoutId: null }
  }
};

function startTypewriter(character) {
  console.log("Starting typewriter for: " + character);
  
  var data = typewriterData[character];
  if (!data) {
    console.error("Character not found: " + character);
    return;
  }
  
  // Reset state
  data.state.iIndex = 0;
  data.state.iTextPos = 0;
  data.state.sContents = '';
  data.state.iArrLength = data.text[0].length;
  
  // Clear any existing timeout
  if (data.state.timeoutId) {
    clearTimeout(data.state.timeoutId);
  }
  
  typewriter(character);
}

function typewriter(character) {
  var data = typewriterData[character];
  var state = data.state;
  var aText = data.text;
  
  state.sContents = ' ';
  state.iRow = Math.max(0, state.iIndex - state.iScrollAt);
  var destination = document.getElementById("typedtext" + character);
  
  if (!destination) {
    console.error("Destination element not found: typedtext" + character);
    return;
  }
  
  // Build the content with rotating spans for each line
  while (state.iRow < state.iIndex) {
    var rotation = (Math.random() * 3 - 2).toFixed(0);
    state.sContents += '<span class="line" style="transform: rotate(' + rotation + 'deg); display: inline-block;">' + aText[state.iRow++] + '</span><br>';
  }
  
  // Add the current line being typed
  var currentRotation = (Math.random() * 3 - 2).toFixed(0);
  var currentText = aText[state.iIndex].substring(0, state.iTextPos);
  destination.innerHTML = state.sContents + '<span class="line" style="transform: rotate(' + currentRotation + 'deg); display: inline-block;">' + currentText + '?</span>';
  
  if (state.iTextPos++ == state.iArrLength) {
    state.iTextPos = 0;
    state.iIndex++;
    if (state.iIndex != aText.length) {
      state.iArrLength = aText[state.iIndex].length;
      state.timeoutId = setTimeout(function() { typewriter(character); }, 500);
    } else {
      // finished all lines
      if (data.onComplete) data.onComplete();
    }
  } else {
    state.timeoutId = setTimeout(function() { typewriter(character); }, state.iSpeed);
  }
}

$(document).ready(function () {
  if ($.fn && typeof $.fn.draggable === "function") {
    $("img").draggable({
      cancel: ".overlay-bug img",   // optional: list selectors to exclude
      containment: "document"       // optional: keep within viewport
    });
  } else {
    console.warn("jQuery UI draggable not loaded; images not draggable.");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const stages = [
    document.getElementById("buildup-1"), // BODER
    document.getElementById("buildup-2"), // BODER2
    document.getElementById("buildup-3"), // BODER3
  ];
  const revealContent = document.getElementById("reveal-content");
  let started = false;

  if (header && revealContent && !stages.some(s => !s)) {
    header.style.cursor = "pointer";

    header.addEventListener("click", () => {
      if (started) return;
      started = true;

      // step timings
      stages[0].style.opacity = 1;               // show BODER
      setTimeout(() => stages[1].style.opacity = 1, 600);   // show BODER2
      setTimeout(() => stages[2].style.opacity = 1, 1200);  // show BODER3

      setTimeout(() => {
        revealContent.classList.add("revealed");
        // Optional fade-out of buildup layers after reveal:
        setTimeout(() => stages.forEach(s => s.style.opacity = 0), 800);
      }, 1800);
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // lineup switcher (leave as-is)
  const btn = document.getElementById('switch-lineup');
  const lineups = Array.from(document.querySelectorAll('.lineup-container'));
  if (btn && lineups.length) {
    let idx = lineups.findIndex(l => l.classList.contains('active'));
    if (idx === -1) idx = 0;

    btn.addEventListener('click', () => {
      lineups[idx].classList.remove('active');
      idx = (idx + 1) % lineups.length;
      lineups[idx].classList.add('active');
    });
  }

  // space page typing buttons with progressive unlock
  const spaceButtons = [
    { btn: document.getElementById('spaceBtn1'), char: 'SPACE1', destId: 'typedtextSPACE1' },
    { btn: document.getElementById('spaceBtn2'), char: 'SPACE2', destId: 'typedtextSPACE2' },
    { btn: document.getElementById('spaceBtn3'), char: 'SPACE3', destId: 'typedtextSPACE3' },
  ];

  const onComplete = {
    SPACE1: () => {
      const n = document.getElementById('spaceBtn2');
      if (n) n.style.display = 'inline-block';
    },
    SPACE2: () => {
      const n = document.getElementById('spaceBtn3');
      if (n) n.style.display = 'inline-block';
    },
    SPACE3: () => {}
  };

  spaceButtons.forEach(entry => {
    if (entry.btn) {
      entry.btn.addEventListener('click', () => {
        const dest = document.getElementById(entry.destId);
        if (dest) dest.innerHTML = '';
        if (typewriterData[entry.char]) {
          typewriterData[entry.char].onComplete = onComplete[entry.char];
        }
        startTypewriter(entry.char);
      });
    }
  });
});