/* =====================================================================
   STORY COPY — edit everything readers see here.
   ---------------------------------------------------------------------
   • Plain text inside the quotes. Keep the quotes and commas.
   • If your text needs an apostrophe, it's fine: these use "double quotes".
   • If you need a double quote inside text, write it as \"like this\".
   • Each card body is a list of paragraphs: ["Paragraph one.", "Paragraph two."]
   • Card order matches the trip order. Don't reorder; map data depends on it.
   ===================================================================== */

const STORY = {

  /* ---------- Top of page ---------- */
  hero: {
    eyebrow: "Planes, Trains and Automobiles · 1987",
    intro: "Two days before Thanksgiving, Neal Page had a two-hour flight from New York to Chicago. It took him three days, two motels, and some shower rings to make it back home.",
    scheduled: "2h 10m",
    // Estimate: leaves Midtown Tue ~5:30 PM ET, walks in the door Thu ~3:00 PM CT.
    actual: "46h 30m",
  },

  /* ---------- Overview section ---------- */
  overview: {
    heading: "The trip at a glance",
    intro: "The planned route was a straight shot to O'Hare. The actual route went through Kansas, Missouri, and most of Illinois.",
  },

  // Small grey line under each stat number
  stats: {
    distance: "miles traveled (planned: 740)",
    days: "for a 2-hour flight",
    states: "NY · KS · MO · IL",
    modes: "from a taxi to the L",
    motels: "one bed, one burned car",
    cars: "still drivable, technically",
  },

  /* ---------- Scrolling section ---------- */
  chapter: {
    eyebrow: "The journey, leg by leg",
    heading: "Scroll to travel",
    intro: "Read each leg, then keep scrolling to watch Neal travel it. The odometer keeps count.",
  },

  // Day labels used on cards and the map
  weekdays: { 1: "Tuesday", 2: "Wednesday", 3: "Thursday" },

  legs: [
    { // 1 · Taxi
      title: "The cab chase",
      route: "Midtown Manhattan → LaGuardia",
      body: [
        "A client meeting drags past five o'clock while Neal watches the clock. Then every cab in Manhattan is spoken for.",
        "He loses one in a sprint, pays a stranger for another, and watches it vanish when he trips over a steamer trunk. Its owner is a large, cheerful stranger he'll come to know very well.",
      ],
    },
    { // 2 · Plane
      title: "Flight to Chicago. Sort of.",
      route: "LaGuardia → Wichita, Kansas",
      body: [
        "His first-class ticket gets bumped to coach, into the seat next to the trunk's owner: Del Griffith, shower curtain ring salesman.",
        "A blizzard closes O'Hare. The plane lands in Wichita instead, about 600 miles southwest of where Neal wants to be.",
      ],
    },
    { // 3 · Taxi
      title: "The Braidwood Inn",
      route: "Wichita airport → motel",
      body: [
        "Every hotel in town is booked. Del knows a guy, and the guy has one room left. With one bed.",
        "Overnight, someone breaks in and takes their cash. It is not a restful night.",
      ],
    },
    { // 4 · Pickup truck
      title: "A lift to the station",
      route: "Motel → Wichita train station",
      body: [
        "A local named Owen gives them a ride to the train station in the back of his pickup. The plan is now the rails.",
      ],
    },
    { // 5 · Train
      title: "The train dies",
      route: "Wichita → rural Missouri",
      body: [
        "The train heads east toward Chicago, then breaks down in the middle of nowhere.",
        "Passengers end up trudging across a farm field to wait for whatever comes next.",
      ],
    },
    { // 6 · Bus
      title: "Packed bus to St. Louis",
      route: "Rural Missouri → St. Louis airport",
      body: [
        "A crowded bus carries the stranded passengers to St. Louis. Del leads a sing-along. Neal does not.",
        "At the airport they agree to go their separate ways.",
      ],
    },
    { // 7 · Rental shuttle
      title: "The rental car that wasn't",
      route: "St. Louis → airport rental lot",
      body: [
        "Neal rents a car on his own, takes the shuttle out to a far-off lot, and finds an empty space where his car should be.",
        "He walks all the way back to the counter, in the cold, and delivers one of the most famous rants in movie history.",
      ],
    },
    { // 8 · Rental car
      title: "Driving on the wrong side",
      route: "St. Louis → central Illinois",
      body: [
        "Del turns up with a rental of his own, and the two head north together.",
        "They end up going the wrong way down the interstate, then a stray cigarette sets the car on fire. They keep driving what's left of it until a state trooper pulls them over and impounds it.",
      ],
    },
    { // 9 · Refrigerated truck
      title: "A cold ride into Chicago",
      route: "Illinois → Chicago",
      body: [
        "With no car and no cash to spare, they hitch the last long stretch in the back of a refrigerated truck.",
        "It's cold. It's Thanksgiving morning. They're almost there.",
      ],
    },
    { // 10 · The L
      title: "The last train home",
      route: "Downtown Chicago → home",
      body: [
        "They part at the L platform. On the ride home, Neal starts piecing together the things Del said along the way, and goes back.",
        "He finds Del alone at the station. Del admits he hasn't had a home in years, not since his wife Marie died.",
      ],
    },
  ],

  // Final card, when the map zooms out to show the whole route
  wholeTrip: {
    title: "The whole trip",
    route: "New York → Chicago, the long way",
    body: [
      "Ten legs, nine modes of transportation, and a detour through two extra states.",
    ],
  },

  /* ---------- Ending ---------- */
  ending: {
    eyebrow: "Thanksgiving Day",
    line1: "He made it home.",
    line2: "And he brought Del.",
    // {miles} is replaced with the total trip mileage
    body: "{miles} miles after leaving a Manhattan boardroom, Neal walks through his front door with an unexpected guest for dinner.",
  },

  footer: [
    "Fan-made visualization. Not affiliated with Paramount Pictures or the filmmakers.",
    "Distances and a few locations are best guesses.",
  ],
};
