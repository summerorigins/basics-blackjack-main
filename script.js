////GLOBAL VARIABLES////

//CONSTANTS
//back of card image:

//current hand array
var sb1Deck = [];
var sb2Deck = [];
var sb3Deck = [];
var call1Deck = [];
var req1Deck = [];
var ques1Deck = [];

var sectionArr = [
  {
    name: "clubDeck",
    handArr: [],
  },
  {
    name: "c1FaceDeck",
    handArr:[],
  },
  {
    name: "q1Dice",
    handArr:[],
  },
  {
    name: "s1Dice",
    handArr:[],
  },
  {
    name: "diaDeck",
    handArr:[],
  },
  {
    name: "spadeDeck",
    handArr:[],
  },
  {
    name: "heartDeck",
    handArr:[],
  },
];

////HELPER FUNCTIONS////
//makeClubDeck
var makeClubDeck = function () {
  var clubDeck = [];
  var clubCounter = 1;
  while (clubCounter <= 10) {
    var clubName = clubCounter;
    ////NOTE TO SELF: add images into card object////
    var card = {
      name: clubName,
      image: `<img
          src="png/club-${clubName}.png"
          alt="${clubName} of club"
          style="width:150px;height:210px;"/>`,
      };

      clubDeck.push(card);
      clubCounter++;
    }
    clubDeck.shift(card);
    return clubDeck;
  };

// Shuffle Club cards!
var shuffleClub = function (clubDeck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < clubDeck.length) {
    var randomIndex = getRandomNumber(clubDeck.length);
    var randomCard = clubDeck[randomIndex];
    var currentCard = clubDeck[currentIndex];
    clubDeck[currentIndex] = randomCard;
    clubDeck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  return clubDeck;
};

//draw a card
var drawClub = function () {
  //if current deck is empty = shuffle time :D
  if (!sb1Deck.length) {
    sb1Deck = shuffleClub(makeClubDeck());
  }
  console.log (sb1Deck)
  sectionArr[0].handArr.push(sb1Deck.pop());
  //grab a card
  console.log(sectionArr[0].handArr)
  return sectionArr[0].handArr;
};

//reset deck
var resetClub = function () {
  sb1Deck.length = 0;
  sectionArr[0].handArr.length = 0;
  sb1Card.innerHTML = `<h2>Song Block 1</h2>`;
  //playerInfo.innerHTML = ``;
};

//player's cards
var showClub = function () {
  sb1Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[0].handArr.length; i += 1) {
    sb1Card.innerHTML += sectionArr[0].handArr[i].image;
  }
};


var makeC1Deck = function () {
  var c1Deck = [];
  var c1suits = ["heart", "diamond", "club", "spade"];

  // Loop over the suits array
  var suitIndex = 0;
  while (suitIndex < c1suits.length) {
    var currentSuit = c1suits[suitIndex];
    var rankCounter = 1;

    while (rankCounter <= 4) {
      var c1Name = rankCounter;
      if (c1Name == 1) {
        c1Name = "ace";
      } else if (c1Name == 2) {
        c1Name = "jack";
      } else if (c1Name == 3) {
        c1Name = "queen";
      } else if (c1Name == 4) {
        c1Name = "king";
      }
      ////NOTE TO SELF: add images into card object////
      var c1Card = {
        name: c1Name,
        suit: currentSuit,
        image: `<img
            src="png/${currentSuit}-${c1Name}.png"
            alt="${c1Name} of ${currentSuit}"
            style="width:150px;height:210px;"/>`,
      };

      c1Deck.push(c1Card);
      rankCounter++;
    }
    suitIndex++;
  };
  console.log(c1Deck, `preshuffle`);
  return c1Deck;
};

var shuffleC1 = function (c1Deck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < c1Deck.length) {
    var randomIndex = getRandomNumber(c1Deck.length);
    var randomCard = c1Deck[randomIndex];
    var currentCard = c1Deck[currentIndex];
    c1Deck[currentIndex] = randomCard;
    c1Deck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  console.log(c1Deck,`c1Deck after shuffle`);
  return c1Deck;
};

var drawC1 = function () {
  //if current deck is empty = shuffle time :D
  if (!call1Deck.length) {
    call1Deck = shuffleC1(makeC1Deck());
  }
  console.log(call1Deck, `call1deck`);
  sectionArr[1].handArr.push(call1Deck.pop());
  //grab a card
  console.log(sectionArr, `sectionarr`);
  console.log(sectionArr[1].handArr, `current hand`);
  return sectionArr[1].handArr;
};

var drawC2 = function () {
  //if current deck is empty = shuffle time :D
  sectionArr[1].handArr.length = 0;
  console.log(sectionArr[1].handArr, `hand after erasing`)
  if (!call1Deck.length) {
    call1Deck = shuffleC1(makeC1Deck());
  };
  sectionArr[1].handArr.push(call1Deck.pop());
  console.log(sectionArr[1].handArr, `current hand`);
  return sectionArr[1].handArr;
};

//reset deck
var resetC1 = function () {
  call1Deck.length = 0;
  sectionArr[1].handArr.length = 0;
  c1Card.innerHTML = ``;
};

//player's cards
var showC1 = function () {
  c1Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[1].handArr.length; i += 1) {
    c1Card.innerHTML += sectionArr[1].handArr[i].image;
  }
};

//player's cards
var showC2 = function () {
  c2Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[1].handArr.length; i += 1) {
    c2Card.innerHTML += sectionArr[1].handArr[i].image;
  }
};

var showC3 = function () {
  c3Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[1].handArr.length; i += 1) {
    c3Card.innerHTML += sectionArr[1].handArr[i].image;
  }
};

var showC4 = function () {
  c4Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[1].handArr.length; i += 1) {
    c4Card.innerHTML += sectionArr[1].handArr[i].image;
  }
};

var makeQ1Deck = function () {
  var q1Deck = [];
  var q1Desc = ``;
  var rankCounter = 1;
  while (rankCounter <= 6) {
    var q1Name = rankCounter;
    if (q1Name == 1) {
      q1Desc = "<h2> ⚀ ⚀ ROMANCE ⚀ ⚀ </h2> <br/> ♦ Rocky / Ending ♦ <br/> ♣ Blooming / Evolving ♣ <br/> ♥ Potential / Jealousy ♥ <br/> ♠ Unrequited / Star-Crossed ♠ <br/> ️";
    } else if (q1Name == 2) {
      q1Desc = "<h2> ⚁ ⚁ FRIENDSHIP ⚁ ⚁ </h2> <br/> ♦ Conflict / Considering Betrayal ♦ <br/> ♣ Strengthened / Reignited ♣ <br/> ♥ Secrets / Conspiracy ♥ <br/> ♠ Taking More / Giving More ♠ <br/>";
    } else if (q1Name == 3) {
      q1Desc = "<h2> ⚂ ⚂ FAMILY ⚂ ⚂ </h2> <br/> ♦ Rivalry / Unpleasant Revelations ♦ <br/> ♣ Shifting Definitions / Calcifying Definition ♣ <br/> ♥ Growing (+1) / Reduced (-1) ♥ <br/> ♠ Overwhelming / Non-existent ♠ <br/>";
    } else if (q1Name == 4) {
      q1Desc = "<h2> ⚃ ⚃ MONEY ⚃ ⚃ </h2> <br/> ♦ Not Enough / Terrible Windfall ♦ <br/> ♣ Important / Less Important ♣ <br/> ♥ Career Prospect / Career Change ♥ <br/> ♠ Narrow Chance / Shallow Prospects ♠ <br/>";
    } else if (q1Name == 5) {
      q1Desc = "<h2> ⚄ ⚄ OTHER I ⚄ ⚄ </h2> <br/> ♦ THE FUTURE: Unclear / Far Too Clear ♦ <br/> ♣ TODAY: Mundane / Ominous ♣ <br/> ♥ INFATUATION: Innocent / Scandalous ♥ <br/> ♠ CONVERSATION: Definitive / Nagging ♠ <br/>";
    } else if (q1Name == 6) {
      q1Desc = "<h2> ⚅ ⚅ OTHER II ⚅ ⚅ </h2> <br/> ♦ THE PAST: Out of Reach / Returning ♦ <br/> ♣ LAST NIGHT'S DREAM: Enlightening / Confusing ♣ <br/> ♥ DECISION: Life-Changing / Day-to-Day ♥ <br/> ♠ CONCLUSION: Painfully Slow / Violently Sudden ♠ <br/>";
    };
      ////NOTE TO SELF: add images into card object////
    var q1Dice = {
      name: q1Name,
      desc: q1Desc,
    };
    q1Deck.push(q1Dice);
    rankCounter++;
  };
  console.log(q1Deck, `preshuffle`);
  return q1Deck;
};

var shuffleQ1 = function (q1Deck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < q1Deck.length) {
    var randomIndex = getRandomNumber(q1Deck.length);
    var randomCard = q1Deck[randomIndex];
    var currentCard = q1Deck[currentIndex];
    q1Deck[currentIndex] = randomCard;
    q1Deck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  console.log(q1Deck,`q1Deck after shuffle`);
  return q1Deck;
};

var drawQ1 = function () {
  //if current deck is empty = shuffle time :D
  if (!ques1Deck.length) {
    ques1Deck = shuffleQ1(makeQ1Deck());
  }
  console.log(ques1Deck, `ques1deck`);
  sectionArr[2].handArr.push(ques1Deck.pop());
  //grab a card
  console.log(sectionArr, `sectionarr`);
  console.log(sectionArr[2].handArr, `current hand`);
  return sectionArr[2].handArr;
};

var showQ1 = function () {
  ques1.innerHTML = ``;
  for (var i = 0; i < sectionArr[2].handArr.length; i += 1) {
    ques1.innerHTML += sectionArr[2].handArr[i].desc;
  }
};

var showQ2 = function () {
  ques2.innerHTML = ``;
  for (var i = 0; i < sectionArr[2].handArr.length; i += 1) {
    ques2.innerHTML += sectionArr[2].handArr[i].desc;
  }
};

var showQ3 = function () {
  ques3.innerHTML = ``;
  for (var i = 0; i < sectionArr[2].handArr.length; i += 1) {
    ques3.innerHTML += sectionArr[2].handArr[i].desc;
  }
};

var showQ4 = function () {
  ques4.innerHTML = ``;
  for (var i = 0; i < sectionArr[2].handArr.length; i += 1) {
    ques4.innerHTML += sectionArr[2].handArr[i].desc;
  }
};

//reset deck
var resetQ1 = function () {
  ques1Deck.length = 0;
  sectionArr[2].handArr.length = 0;
  //ques1Card.innerHTML = ``;

};

var makeS1Deck = function () {
  var s1Deck = [];
  var s1Desc = ``;
  var rankCounter = 1;
  while (rankCounter <= 6) {
    var s1Name = rankCounter;
    if (s1Name == 1) {
      s1Desc = "<h3>Something sunny and warm, a dream of another place.</h3>";
    } else if (s1Name == 2) {
      s1Desc = "<h3>An old standard – a cliché – you haven’t listened to in years.</h3>";
    } else if (s1Name == 3) {
      s1Desc = "<h3>An undeniably good song from an act you dislike.</h3>";
    } else if (s1Name == 4) {
      s1Desc = "<h3>A Top 40 track from previous years.</h3>";
    } else if (s1Name == 5) {
      s1Desc = "<h3>A song you associate with someone you no longer talk to.</h3>";
    } else if (s1Name == 6) {
      s1Desc = "<h3>Something cool, and dark – something to drift away to.</h3>";
    };
      ////NOTE TO SELF: add images into card object////
    var s1Dice = {
      name: s1Name,
      desc: s1Desc,
      image: `<img
          src="png/dice-${s1Name}.png"
          style="width:50px;height:50px;"/>`,
    };
    s1Deck.push(s1Dice);
    rankCounter++;
  };
  console.log(s1Deck, `preshuffle`);
  return s1Deck;
};

var shuffleS1 = function (s1Deck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < s1Deck.length) {
    var randomIndex = getRandomNumber(s1Deck.length);
    var randomCard = s1Deck[randomIndex];
    var currentCard = s1Deck[currentIndex];
    s1Deck[currentIndex] = randomCard;
    s1Deck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  console.log(s1Deck,`s1Deck after shuffle`);
  return s1Deck;
};

var drawS1 = function () {
  //if current deck is empty = shuffle time :D
  if (!req1Deck.length) {
    req1Deck = shuffleS1(makeS1Deck());
  }
  console.log(req1Deck, `req1deck`);
  sectionArr[3].handArr.push(req1Deck.pop());
  //grab a card
  console.log(sectionArr, `sectionarr`);
  console.log(sectionArr[3].handArr, `current hand`);
  return sectionArr[3].handArr;
};

var showS1 = function () {
  sReq1.innerHTML = ``;
  for (var i = 0; i < sectionArr[3].handArr.length; i += 1) {
    sReq1.innerHTML += sectionArr[3].handArr[i].desc;
  }
};

var showS2 = function () {
  sReq2.innerHTML = ``;
  for (var i = 0; i < sectionArr[3].handArr.length; i += 1) {
    sReq2.innerHTML += sectionArr[3].handArr[i].desc;
  }
};

var showS3 = function () {
  sReq3.innerHTML = ``;
  for (var i = 0; i < sectionArr[3].handArr.length; i += 1) {
    sReq3.innerHTML += sectionArr[3].handArr[i].desc;
  }
};

var showS4 = function () {
  sReq4.innerHTML = ``;
  for (var i = 0; i < sectionArr[3].handArr.length; i += 1) {
    sReq4.innerHTML += sectionArr[3].handArr[i].desc;
  }
};

//reset deck
var resetS1 = function () {
  req1Deck.length = 0;
  sectionArr[3].handArr.length = 0;
  //c1Card.innerHTML = ``;
};

///// DIA DECK
var makeDiaDeck = function () {
  var diaDeck = [];
  var diaCounter = 1;
  while (diaCounter <= 10) {
    var diaName = diaCounter;
    ////NOTE TO SELF: add images into card object////
    var card = {
      name: diaName,
      image: `<img
          src="png/diamond-${diaName}.png"
          alt="${diaName} of diamonds"
          style="width:150px;height:210px;"/>`,
      };

      diaDeck.push(card);
      diaCounter++;
    }
    diaDeck.shift(card);
    return diaDeck;
  };

// Shuffle Dia cards!
var shuffleDia = function (diaDeck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < diaDeck.length) {
    var randomIndex = getRandomNumber(diaDeck.length);
    var randomCard = diaDeck[randomIndex];
    var currentCard = diaDeck[currentIndex];
    diaDeck[currentIndex] = randomCard;
    diaDeck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  return diaDeck;
};

//draw a card
var drawDia = function () {
  //if current deck is empty = shuffle time :D
  if (!sb2Deck.length) {
    sb2Deck = shuffleDia(makeDiaDeck());
  }
  console.log (sb2Deck)
  sectionArr[4].handArr.push(sb2Deck.pop());
  //grab a card
  console.log(sectionArr[4].handArr)
  return sectionArr[4].handArr;
};

//reset deck
var resetDia = function () {
  sb2Deck.length = 0;
  sectionArr[4].handArr.length = 0;
  sb2Card.innerHTML = ``;
  //playerInfo.innerHTML = ``;
};

//player's cards
var showDia = function () {
  sb2Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[4].handArr.length; i += 1) {
    sb2Card.innerHTML += sectionArr[4].handArr[i].image;
  }
};


/////// SPADES
var makeSpadeDeck = function () {
  var spadeDeck = [];
  var spadeCounter = 1;
  while (spadeCounter <= 10) {
    var spadeName = spadeCounter;
    ////NOTE TO SELF: add images into card object////
    var card = {
      name: spadeName,
      image: `<img
          src="png/spade-${spadeName}.png"
          alt="${spadeName} of spades"
          style="width:150px;height:210px;"/>`,
      };

      spadeDeck.push(card);
      spadeCounter++;
    }
    spadeDeck.shift(card);
    return spadeDeck;
  };

// Shuffle Spade cards!
var shuffleSpade = function (spadeDeck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < spadeDeck.length) {
    var randomIndex = getRandomNumber(spadeDeck.length);
    var randomCard = spadeDeck[randomIndex];
    var currentCard = spadeDeck[currentIndex];
    spadeDeck[currentIndex] = randomCard;
    spadeDeck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  return spadeDeck;
};

//draw a card
var drawSpade = function () {
  //if current deck is empty = shuffle time :D
  if (!sb3Deck.length) {
    sb3Deck = shuffleSpade(makeSpadeDeck());
  }
  console.log (sb3Deck)
  sectionArr[5].handArr.push(sb3Deck.pop());
  //grab a card
  console.log(sectionArr[5].handArr)
  return sectionArr[5].handArr;
};

//reset deck
var resetSpade = function () {
  sb3Deck.length = 0;
  sectionArr[5].handArr.length = 0;
  sb3Card.innerHTML = ``;
  //playerInfo.innerHTML = ``;
};

//player's cards
var showSpade = function () {
  sb3Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[5].handArr.length; i += 1) {
    sb3Card.innerHTML += sectionArr[5].handArr[i].image;
  }
};


//////HEART DECK
var makeHeartDeck = function () {
  var heartDeck = [];
  var heartCounter = 1;
  while (heartCounter <= 10) {
    var heartName = heartCounter;
    ////NOTE TO SELF: add images into card object////
    var card = {
      name: heartName,
      image: `<img
          src="png/heart-${heartName}.png"
          alt="${heartName} of hearts"
          style="width:150px;height:210px;"/>`,
      };

      heartDeck.push(card);
      heartCounter++;
    }
    heartDeck.shift(card);
    return heartDeck;
  };

// Shuffle Heart cards!
var shuffleHeart = function (heartDeck) {
  //RNG time!!
  var getRandomNumber = function (max) {
    return Math.floor(Math.random() * max);
  };
  // Loop over the card deck array once
  var currentIndex = 0;
  while (currentIndex < heartDeck.length) {
    var randomIndex = getRandomNumber(heartDeck.length);
    var randomCard = heartDeck[randomIndex];
    var currentCard = heartDeck[currentIndex];
    heartDeck[currentIndex] = randomCard;
    heartDeck[randomIndex] = currentCard;
    currentIndex++;
  }
  // Return the shuffled deck
  return heartDeck;
};

//draw a card
var drawHeart = function () {
  //if current deck is empty = shuffle time :D
  if (!sb3Deck.length) {
    sb3Deck = shuffleHeart(makeHeartDeck());
  }
  console.log (sb3Deck)
  sectionArr[6].handArr.push(sb3Deck.pop());
  //grab a card
  console.log(sectionArr[6].handArr)
  return sectionArr[6].handArr;
};

//reset deck
var resetHeart = function () {
  sb4Deck.length = 0;
  sectionArr[6].handArr.length = 0;
  sb4Card.innerHTML = ``;
  //playerInfo.innerHTML = ``;
};

//player's cards
var showHeart = function () {
  sb4Card.innerHTML = ``;
  for (var i = 0; i < sectionArr[6].handArr.length; i += 1) {
    sb4Card.innerHTML += sectionArr[6].handArr[i].image;
  }
};
