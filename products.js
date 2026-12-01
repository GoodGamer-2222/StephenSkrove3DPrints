// ===== EDIT THIS FILE to change shop info and products =====
const SHOP = {
  name: "Stephen Skrove 3D Prints",     // shop name (includes the owner's real name)
  email: "3f9c325b5938415c6dbc39059dd14b69",  // FormSubmit address or alias: order requests go here (not shown to customers)
  contactEmail: "stephenskrove@gmail.com",    // shown to customers in the footer and error messages
  meetupSpots: ["Dutch Bros Coffee, 332 NW 6th St"],  // public meetup places customers can pick
  replyTime: "within a day or two",             // shown on the confirmation page: how soon you'll reply
  ownerName: "Stephen",                  // your first name, shown on the About page (leave "" to hide)
  ownerPhoto: "",                       // e.g. "images/me.jpg" (leave "" for no photo)
  area: "Grants Pass",                  // shown on the home page and footer
  payment: "cash, Venmo, or Zelle",    // how meetup customers pay
  shipPayment: "Apple Pay or Zelle"    // payment options you send to shipping customers (edit to match what you offer)
};

// Categories: "words" are extra search keywords. "color" tints the placeholder picture.
const CATS = {
  animals:    { label: "Animals", color: "#2f5fb8", words: "animal animals pet critter toy toys" },
  vehicles:   { label: "Vehicles", color: "#0e6f62", words: "vehicle vehicles toy toys vroom kids play hotwheels" },
  desk:       { label: "Desk Toys", color: "#7a4bb5", words: "desk toy toys fidget decor decoration" },
  functional: { label: "Functional", color: "#b0405a", words: "functional useful practical working helpful" },
  mystery:    { label: "Mystery Boxes", color: "#b8741a", words: "mystery box boxes surprise gift random idk" }
};

// Color swatches (any CSS background). "Colored" shows as white with colored splashes.
const GLITTER = (c, base) => `radial-gradient(circle at 25% 30%,${c} 0 1.5px,transparent 2px),radial-gradient(circle at 70% 55%,${c} 0 1.5px,transparent 2px),radial-gradient(circle at 40% 80%,${c} 0 1px,transparent 1.5px),${base}`;
const COLORS = {
  Green: "#2f8f4e", Gray: "#8a8f94", White: "#f2f2f2", Yellow: "#e8c52a", Red: "#c8362e",
  Blue: "#2f5fb8", Purple: "#7a4bb5",
  "Silk Gold": "linear-gradient(135deg,#8a6a1c,#f1d27a 40%,#b8902f 60%,#f6e3a1)",
  "Silk Red": "linear-gradient(135deg,#6e0f12,#e0494d 40%,#9a1b20 60%,#f08488)",
  "Black / Blue Glitter": GLITTER("#6ab0ff", "#1a1a1a"),
  "Black / Gold Glitter": GLITTER("#e8c25a", "#1a1a1a"),
  Colored: "radial-gradient(circle at 25% 30%,#c8362e 0 3px,transparent 3.5px),radial-gradient(circle at 72% 25%,#2f5fb8 0 3px,transparent 3.5px),radial-gradient(circle at 62% 74%,#2f8f4e 0 3px,transparent 3.5px),radial-gradient(circle at 28% 72%,#e8c52a 0 2.5px,transparent 3px),#f2f2f2",
  "Gray/Black and White": "linear-gradient(90deg,#444 50%,#f2f2f2 50%)"
};
const ALL = ["Green", "Gray", "White", "Yellow", "Red", "Blue", "Purple", "Silk Gold", "Silk Red", "Black / Blue Glitter", "Black / Gold Glitter", "Colored"];  // every product gets these
const NO_COLORED = ALL.filter(c => c !== "Colored");  // used by products that can't be "Colored"

// To add a product, copy a line. Fields: id, name, price, cat (a key from CATS), colors, desc.
// Attribution: sources: [{ designer, title, url, license, licenseUrl, remix }] (shown as a line under the description; easiest to fill in from admin.html). "credit" is a plain-text fallback used only when there are no sources.
// tags: extra search words. icon: a key from ICONS in icons.js (the placeholder picture). Optional: featured: true (shows on the home page), mystery: true (no color choice),
// images: ["images/x-1.jpg", ...] (first = main photo), defaultColor, soldOut: ["Red"], note: "text".
const D = { soldOut: [], tags: "", note: "", images: [], defaultColor: "" };
const PRODUCTS = [
  { ...D, id: "rocket-truck", icon: "rocket", name: "Rocket Launcher Truck", price: 13, cat: "vehicles", colors: ALL,
    desc: "A rugged truck with a moving, rotating rocket pod assembly. The wheels move too, so it rolls along. Great for pretend play or a desk display. Based on the RM-70 Vampire 4D rocket launcher.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small truck - RM-70 Vampire 4D - printed in one piece", url: "https://www.printables.com/model/210683-small-truck-rm-70-vampire-4d-printed-in-one-piece" }] },
  { ...D, id: "tow-truck", note: "Small parts warning: this model has small parts, so it is not suitable for small children.", icon: "tow", name: "Flatbed Tow Truck With Car", price: 15, cat: "vehicles", colors: ALL,
    desc: "A detailed flatbed tow truck with a functional ramp on the back for driving other model cars (like the included Skoda 120 car) onto the flatbed. Load one up and haul it away. The ramp folds and the wheels rotate. The included small car has working wheels and lots of detail.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Mini car - Tow truck - printed in one piece without supports", url: "https://www.printables.com/model/385030-mini-car-tow-truck-printed-in-one-piece-without-su" }] },
  { ...D, id: "cement-mixer", tags: "truck", icon: "mixer", name: "Cement Mixer", price: 13, cat: "vehicles", colors: ALL,
    desc: "A construction site workhorse. The barrel rotates by hand, and the chassis has working wheels, so you can roll it around the job site.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Little beton mixer truck - Malý domíchávač", url: "https://www.printables.com/model/86386-little-beton-mixer-truck-maly-domichavac" }] },
  { ...D, id: "backhoe", tags: "construction", icon: "backhoe", name: "Backhoe", price: 12, cat: "vehicles", colors: ALL,
    desc: "A backhoe with a fully positionable rear digging arm and working wheels, ready for pretend digging on any job site.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small tractor - flexi excavator - printed in one piece", url: "https://www.printables.com/model/233416-small-tractor-flexi-excavator-printed-in-one-piece" }] },
  { ...D, id: "tanker-semi", tags: "truck semi", note: "Small parts warning: this model has small parts, so it is not suitable for small children.", icon: "tanker", name: "Tanker Semi", price: 13, cat: "vehicles", colors: ALL,
    desc: "A long-haul liquid transporter: a cab pulling a cylindrical tank on a flatbed trailer. The trailer is detachable and comes with 4 spare wheels, and the model's wheels work.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Mini truck with trailer - tanker - printed in one piece", url: "https://www.printables.com/model/255294-mini-truck-with-trailer-tanker-printed-in-one-piec" }] },
  { ...D, id: "container-semi", tags: "truck semi", icon: "container", name: "Container Semi", price: 13, cat: "vehicles", colors: ALL,
    desc: "A heavy freight cab connected to a detachable shipping container trailer. The container (a hollow rectangular crate) comes on and off the trailer easily, so you can fill it with your own mini cargo.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small truck - container - print without supports", url: "https://www.printables.com/model/281170-small-truck-container-print-without-supports" }] },
  { ...D, id: "offroad-semi", tags: "truck semi", icon: "offroad", name: "Off-road Semi", price: 12, cat: "vehicles", colors: ALL,
    desc: "An eight-wheeled off-road semi, designed to look like a Tatra 813, the Czechoslovak heavy off-road truck built from 1967 to 1982. The wheels work, so it rolls along.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small truck - Tatra 813 KOLOS - printed in one piece", url: "https://www.printables.com/model/204992-small-truck-tatra-813-kolos-printed-in-one-piece" }] },
  { ...D, id: "dump-truck", icon: "dump", name: "Long Dump Truck", price: 12, cat: "vehicles", colors: ALL,
    desc: "A 6-wheeled dump truck with a dump bucket that really dumps, plus working wheels. Haul a load and tip it out.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small truck - printed in one piece", url: "https://www.printables.com/model/203724-small-truck-printed-in-one-piece" }] },
  { ...D, id: "bobcat", note: "Small parts warning: this model has small parts, so it is not suitable for small children.", tags: "construction loader", icon: "bobcat", name: "Bobcat Tractor", price: 8, cat: "vehicles", featured: true, colors: ALL,
    desc: "A compact 4-wheeled skid-steer utility loader. The front loader arms move by hand and the wheels rotate freely, so it's ready to scoop and push.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Little Bobcat - printed in one piece without support", url: "https://www.printables.com/model/236978-little-bobcat-printed-in-one-piece-without-support" }] },
  { ...D, id: "van", icon: "van", name: "Simple Van", price: 6, cat: "vehicles", colors: ALL,
    desc: "A hard, angular van with stylized, minimalist features and working wheels. Simple and fun to roll around.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small van - Malá dodávka", url: "https://www.printables.com/model/85917-small-van-mala-dodavka" }] },
  { ...D, id: "car", icon: "car", name: "Simple Car", price: 6, cat: "vehicles", colors: ALL,
    desc: "A hard, angular SUV/car with stylized, minimalist features and working wheels. Simple and fun to roll around.",
    credit: "Design by SHR3D.eu on Printables.",
    sources: [{ designer: "SHR3D.eu", title: "Small car - Malé autíčko", url: "https://www.printables.com/model/85918-small-car-male-auticko" }] },
  { ...D, id: "gecko", tags: "lizard reptile", icon: "gecko", name: "Articulated Gecko", price: 10, cat: "animals", featured: true, colors: ALL,
    desc: "A little gecko with multiple interlocking tail segments that wiggle organically. The main body is not articulated, so all the wiggle comes from the tail.",
    credit: "Design by Timmy on Printables.",
    sources: [{ designer: "Timmy", title: "Cute Gecko - Articulated Toy - Free to sell", url: "https://www.printables.com/model/1423253-cute-gecko-articulated-toy-free-to-sell" }] },
  { ...D, id: "chicken", icon: "chicken", name: "Flexi Chicken", price: 8, cat: "animals", featured: true, colors: ALL,
    desc: "A 2D chicken with a swinging, multi-jointed body that flexes as you move it. A fun fidget or desk buddy.",
    credit: "Design by Buchtomil on Printables.",
    sources: [{ designer: "Buchtomil", title: "Flexi Chicken", url: "https://www.printables.com/model/920610-flexi-chicken-bslepicka-koko" }] },
  { ...D, id: "snake", icon: "snake", tags: "reptile", name: "Articulated Snake", price: 14, cat: "animals", colors: ALL,
    desc: "An articulated snake with a long, jointed body that bends and wiggles when you move it. Pose it, coil it up, or just fidget with it.",
    credit: "Design by TechnicaL on Printables.",
    sources: [{ designer: "TechnicaL", title: "Articulated Snake", url: "https://www.printables.com/model/195000-articulated-snake" }] },
  { ...D, id: "rex", icon: "rex", tags: "dinosaur dino", name: "Flexi Rex", price: 8, cat: "animals", colors: ALL,
    desc: "A flat, 2D dinosaur with an articulated body, so it wiggles and flexes when you move it. A fun fidget or desk buddy.",
    credit: "Original design by Kirbs on Thingiverse, remixed by AgentSCAD on Printables.",
    sources: [{ designer: "AgentSCAD", title: "Flexi Rex", url: "https://www.printables.com/model/4035-flexi-rex", remix: "Remix of Flexi Rex by Kirbs (Thingiverse)." }] },
  { ...D, id: "slug", icon: "slug", name: "Articulated Slug", price: 6, cat: "animals", colors: ALL,
    desc: "A friendly articulated slug with feelers and a segmented body that moves freely when you wiggle it. A quirky little fidget or desk buddy.",
    credit: "Design by Copper Keep on Printables.",
    sources: [{ designer: "Copper Keep", title: "Friendly Articulated Slug", url: "https://www.printables.com/model/229666-friendly-articulated-slugf" }] },
  { ...D, id: "lizard", icon: "gecko", tags: "reptile", name: "Articulated Lizard", price: 8, cat: "animals", colors: ALL,
    desc: "An articulated lizard whose body, legs, and tail all move, so you can pose it however you like or let it climb your monitor.",
    credit: "Design by Kris Cyber on Printables.",
    sources: [{ designer: "Kris Cyber", title: "Flexi Gecko Articulated (real ones from a real author)", url: "https://www.printables.com/model/1537993-real-ones-from-a-real-author-flexi-gecko-articulat" }] },
  { ...D, id: "orca", icon: "orca", tags: "whale", name: "Articulated Orca", price: 8, cat: "animals", colors: ALL,
    desc: "An articulated orca whose jointed body flexes like it's swimming, tail included. Pose it or just fidget with it.",
    credit: "Design by Mattes on Printables.",
    sources: [{ designer: "Mattes", title: "Articulated Orca", url: "https://www.printables.com/model/760041-articulated-orca" }] },
  { ...D, id: "spider", icon: "spider", name: "Articulated Spider", price: 6, cat: "animals", colors: ALL,
    desc: "An articulated jumping spider with articulated legs and head. A small hook near the back lets you turn it into a keychain or hang it up. A fun fidget, desk buddy, or gentle scare for friends who don't like spiders.",
    credit: "Design by Daann_ii on Printables.",
    sources: [{ designer: "Daann_ii", title: "Articulated Jumping Spider", url: "https://www.printables.com/model/899258-articulated-jumping-spider" }] },
  { ...D, id: "flower-dragon", icon: "dragon", name: "Flower Dragon", price: 13, cat: "animals", colors: ALL,
    desc: "An articulated dragon whose body sections are shaped like lotus flowers or roses. It bends and wiggles when you move it, so you can pose it or just fidget with it.",
    credit: "Design by Daann_ii on Printables.",
    sources: [{ designer: "Daann_ii", title: "Articulated Lotus Dragon", url: "https://www.printables.com/model/907634-articulated-lotus-dragon" }] },
  { ...D, id: "capybara", icon: "capybara", name: "Articulated Capybara", price: 6, cat: "animals", colors: ALL,
    desc: "An articulated baby capybara with a jointed body that bends and wiggles when you move it. A relaxed little desk buddy, small enough to be a pocket pet.",
    credit: "Design by Fulcrum Studio on Printables.",
    sources: [{ designer: "Fulcrum Studio", title: "Articulated Pocket Pets - Baby Capybara", url: "https://www.printables.com/model/1166421-articulated-pocket-pets-baby-capybara" }] },
  { ...D, id: "thumb-piano", icon: "piano", name: "Thumb Piano", price: 8, cat: "desk", colors: ALL,
    desc: "A fully playable (though not very musical) acoustic instrument shell fitted with plastic plucking tines. Pluck the tines to make notes.",
    credit: "Design by Alpes86 on Printables.",
    sources: [{ designer: "Alpes86", title: "Thumb Piano", url: "https://www.printables.com/model/443711-thumb-piano" }] },
  { ...D, id: "thumb-drum", icon: "drum", name: "Thumb Drum", price: 9, cat: "desk", colors: ALL,
    desc: "A pocket-sized hand percussion tool that makes distinct hollow tones when you play it. Includes two attached spring-style thumb drumsticks. To play, hold the finger notches between your index and middle fingers and flick the drumstick lever with your thumbnail.",
    credit: "Design by LoboCNC on Printables.",
    sources: [{ designer: "LoboCNC", title: "Thumb Drum", url: "https://www.printables.com/model/233091-thumb-drum" }] },
  { ...D, id: "wolf", icon: "wolf", name: "Low Poly Wolf", price: 6, cat: "animals", colors: ALL,
    desc: "A modern, geometric tabletop statue with sharp, artistic polygon features. A good desk or shelf decoration. About 50 × 60 × 100 mm.",
    credit: "Design by Sarathy Srinath on Printables.",
    sources: [{ designer: "Sarathy Srinath", title: "Low Poly Wolf - Free to Sell", url: "https://www.printables.com/model/1701459-low-poly-wolf-free-to-sell" }] },
  { ...D, id: "cat", icon: "cat", name: "Cat Statue", price: 5, cat: "animals", colors: ALL,
    desc: "A cartoonish cat with a big head, sitting down. A cute little desk or shelf decoration.",
    credit: "Design by CHICKEMM on Printables.",
    sources: [{ designer: "CHICKEMM", title: "Cute Cat Statue - Free to sell", url: "https://www.printables.com/model/1380887-cute-cat-statue-free-to-sell" }] },
  { ...D, id: "wallet", icon: "wallet", name: "Flat Wallet", price: 11, cat: "functional", colors: ALL,
    desc: "A slim card carrier that fans out up to 5 cards, each in its own pivoting sleeve, so you can see them all and easily grab the right one. It opens and closes with a click.",
    credit: "Design by LoboCNC on Printables.",
    sources: [{ designer: "LoboCNC", title: "Fan Out Card Wallet", url: "https://www.printables.com/model/244198-fan-out-card-wallet" }] },
  { ...D, id: "fidget", icon: "stick", name: "Fidget Stick", price: 3, cat: "desk", colors: ALL,
    desc: "A small joystick-style fidget to keep your hands busy. It can't actually be used for a video game.",
    credit: "Design by Leah Konapelsky (TinkerLink) on Printables.",
    sources: [{ designer: "Leah Konapelsky (TinkerLink)", title: "Joystick Fidget Toy - Free to sell", url: "https://www.printables.com/model/1188504-joystick-fidget-toy-free-to-sell" }] },
  { ...D, id: "egg", tags: "hen chicken", icon: "egg", name: "Fake Egg", price: 4, cat: "functional", colors: NO_COLORED,
    desc: "A smooth, seamless oval print, ideal for custom painting projects or for showing poultry where to lay eggs.",
    credit: "Design by Ts3D on Printables.",
    sources: [{ designer: "Ts3D", title: "Easter Egg - Fun for Kids", url: "https://www.printables.com/model/792561-easter-egg-fun-for-kids" }] },
  { ...D, id: "tank-sign", tags: "aquarium", icon: "sign", name: "Fish Tank Sign", price: 5, cat: "functional", colors: ["Gray/Black and White"],
    desc: "A sign for the outside of a fish tank that says \"Do not tap or knock on glass. It can stress or harm the animals.\" A friendly reminder for visitors.",
    credit: "Design by Daniel Oculus on Printables.",
    sources: [{ designer: "Daniel Oculus", title: "Fish Tank and Aquarium Warning Sign", url: "https://www.printables.com/model/753128-fish-tank-and-aquarium-warning-sign" }] },
  { ...D, id: "benchy", icon: "boat", name: "Benchy Boat", price: 5, cat: "desk", colors: ALL,
    desc: "The iconic 3D printing benchmark tugboat, a fun collector's novelty item. A classic for anyone who loves 3D printing.",
    credit: "Model from Troy peterson on Printables.",
    sources: [{ designer: "Troy peterson", title: "Benchy boat 3D", url: "https://www.printables.com/model/1098763-benchy-boat-3d" }] },

  // Mystery boxes: buyers can't choose items or colors.
  { ...D, id: "mystery-cars-4", icon: "box", name: "Mystery Car Box (4 Items)", price: 25, cat: "mystery", mystery: true, colors: [],
    desc: "Open it to find out what's inside: 4 surprise vehicles. You can't choose which ones or what colors, which adds to the fun." },
  { ...D, id: "mystery-cars-8", icon: "box", name: "Mystery Car Box (8 Items)", price: 40, cat: "mystery", mystery: true, colors: [],
    desc: "Open it to find out what's inside: 8 surprise vehicles. You can't choose which ones or what colors, which adds to the fun." },
  { ...D, id: "mystery-articulated-4", icon: "box", name: "Mystery Articulated Toy Box (4 Items)", price: 25, cat: "mystery", mystery: true, colors: [],
    desc: "Open it to find out what's inside: 4 surprise articulated toys. You can't choose which ones or what colors, which adds to the fun." },
  { ...D, id: "mystery-articulated-8", icon: "box", name: "Mystery Articulated Toy Box (8 Items)", price: 40, cat: "mystery", mystery: true, colors: [],
    desc: "Open it to find out what's inside: 8 surprise articulated toys. You can't choose which ones or what colors, which adds to the fun." },
  { ...D, id: "mystery-desk-4", icon: "box", name: "Mystery Desk Toy Box (4 Items)", price: 25, cat: "mystery", mystery: true, colors: [],
    desc: "Open it to find out what's inside: 4 surprise desk toys and functional items. You can't choose which ones or what colors, which adds to the fun." },
  { ...D, id: "mystery-desk-8", icon: "box", name: "Mystery Desk Toy Box (8 Items)", price: 40, cat: "mystery", mystery: true, colors: [],
    desc: "Open it to find out what's inside: 8 surprise desk toys and functional items. You can't choose which ones or what colors, which adds to the fun." }
];

// Questions shown on the About page. Each item is ["question", "answer"]. In answers, {contactEmail}, {payment}, {shipPayment}, and {area} fill in automatically.
const FAQ = [
  ["How does ordering work?", `Pick what you like and add it to your request list, then send the request. We'll email you from {contactEmail} to confirm availability and the total, and to set up a meetup.`],
  ["Do I pay online?", `No. Nothing is charged when you send a request. For meetups, you pay with {payment} when you pick up. For shipped or delivered orders, we'll email you the total with cost and the payment info ({shipPayment}).`],
  ["Where do we meet if I choose local meetup?", `At a public spot in {area}, which you pick on the order form. Local delivery adds a small additional fee.`],
  ["Do you ship?", `Yes. Choose "Ship it to me" on the order form. Shipping adds a small fee, which we calculate and email you before anything is charged. If the shipping is too much, you can cancel your order.`],
  ["Are the colors exact?", "Colors vary slightly from spool to spool. Tell us if a particular color matters."],
  ["What does \"Colored\" mean?", "Colored items are printed in white and then colored by hand to look realistic, so the exact coloring may vary slightly. You can request a main color, like pink, when you choose Colored, and we'll confirm whether we can match it."],
  ["How do mystery boxes work?", "Each box holds 4 or 8 items from one category: cars, articulated toys, or desk toys and functional items. The items and colors are a surprise, so you can't choose them."],
  ["What are the products made of?", "PLA plastic, printed on a 3D printer."],
  ["What if there's a problem with my order?", `Send a photo of the problem to {contactEmail} and we'll happily refund or replace it.`],
  ["Can you make something custom?", `Maybe! Use the Custom prints link at the bottom of any page to tell us what you have in mind. We'll let you know if we can do it and what it would cost.`]
];

// Care and how-to page. "video" is a file you upload to the videos/ folder (leave "" for "video coming soon").
// Item ids match product ids, and those products get a "How to use it" link.
const CARE = {
  prints: [
    "Keep them away from heat. They're made of PLA plastic, which softens in a hot car or in strong sun for long periods, so don't leave them on a dashboard.",
    "Clean them with a soft, damp cloth. Skip the dishwasher, the microwave, and hot water.",
    "They aren't food-safe, so don't use them for eating or drinking.",
    "Be gentle with moving parts. Work joints and wheels back and forth slowly, and don't force them.",
    "Keep small parts away from children under 3. Items with small parts say so on their page."
  ],
  items: [
    { id: "thumb-drum", title: "Thumb Drum", video: "videos/thumb-drum.mp4",
      text: "Hold the finger notches between your index and middle fingers, then flick the drumstick lever with your thumbnail. Each flick makes a hollow drum sound." },
    { id: "thumb-piano", title: "Thumb Piano", video: "",
      text: "Hold it in both hands and pluck the plastic tines with your thumbs to make notes. It's plastic, so it won't sound like a real kalimba, but it's fun to play." },
    { id: "wallet", title: "Flat Wallet", video: "",
      text: "Slide a card into each sleeve, up to 5. Open it and the cards fan out so you can see them all and grab the one you need. It closes with a click." }
  ]
};
