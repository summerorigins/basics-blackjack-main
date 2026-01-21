////GLOBAL VARIABLES////

//CONSTANTS
//back of card image:

//current hand array
var sb1Deck = [];
var call1Deck = [];

var sectionArr = [
  {
    name: "clubNumDeck",
    handArr: [],
  },
  {
    name: "c1FaceDeck",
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
  //playerInfo.innerHTML = ``;
  sb1Card.innerHTML = `<h2>Song Block 1</h2>`;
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