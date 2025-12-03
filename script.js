// Packages data 
const packages = [
  {city:"Paris, France", img:"images/paris.jpg", pkgs:[
    {name:"Budget Tour",price:"$800",img:"images/paris.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Eiffel Tower Entry"]},
    {name:"Premium Paris",price:"$1500",img:"images/paris.jpg",includes:["4 Nights Hotel","City Tour","Wine Tasting"]},
    {name:"Luxury Tour",price:"$2000",img:"images/paris.jpg",includes:["5 Nights 4-Star Hotel","All Meals","Private Guide","Seine Cruise","Airport Pickup"]}
  ]},
  {city:"New York, USA", img:"images/new york.jpg", pkgs:[
    {name:"Explorer",price:"$900",img:"images/new york.jpg",includes:["3 Nights Hotel","City Tour","Museum Entry"]},
    {name:"Premium NY",price:"$1600",img:"images/new york.jpg",includes:["4 Nights Hotel","All Meals","Broadway Show"]},
    {name:"Luxury Stay",price:"$2500",img:"images/new york.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Broadway Show","Airport Pickup"]}
  ]},
  {city:"Tokyo, Japan", img:"images/tokyo.jpg", pkgs:[
    {name:"Starter Pack",price:"$950",img:"images/tokyo.jpg",includes:["3 Nights Hotel","Breakfast","Tokyo Tower Entry","Metro Pass"]},
    {name:"Premium Tokyo",price:"$1600",img:"images/tokyo.jpg",includes:["4 Nights Hotel","City Tour","Disneyland"]},
    {name:"Luxury Stay",price:"$2400",img:"images/tokyo.jpg",includes:["5 Nights 4-Star Hotel","All Meals","Disneyland","Airport Pickup"]}
  ]},
  {city:"London, UK", img:"images/london.jpg", pkgs:[
    {name:"Classic London",price:"$850",img:"images/london.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","London Eye"]},
    {name:"Premium London",price:"$1600",img:"images/london.jpg",includes:["4 Nights Hotel","All Meals","Private Guide"]},
    {name:"Royal Experience",price:"$2200",img:"images/london.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Theatre Show","Airport Pickup"]}
  ]},
  {city:"Rome, Italy", img:"images/rome.jpg", pkgs:[
    {name:"Historic Rome",price:"$780",img:"images/rome.jpg",includes:["3 Nights Hotel","Breakfast","Colosseum Tour","Vatican Visit"]},
    {name:"Premium Rome",price:"$1550",img:"images/rome.jpg",includes:["4 Nights Hotel","City Tour","Wine Tasting"]},
    {name:"Luxury Rome",price:"$2100",img:"images/rome.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Wine Tasting","Airport Pickup"]}
  ]},
  {city:"Sydney, Australia", img:"images/sydney.jpg", pkgs:[
    {name:"Explorer",price:"$900",img:"images/sydney.jpg",includes:["3 Nights Hotel","City Tour","Opera House Visit"]},
    {name:"Premium Sydney",price:"$1600",img:"images/sydney.jpg",includes:["4 Nights Hotel","All Meals","Harbour Cruise"]},
    {name:"Luxury Stay",price:"$2300",img:"images/sydney.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Harbour Cruise","Airport Pickup"]}
  ]},
  {city:"Dubai,UAE", img:"images/dubai.jpg", pkgs:[
    {name:"Desert Adventure",price:"$1000",img:"images/dubai.jpg",includes:["3 Nights Hotel","Breakfast","Desert Safari","Dhow Cruise"]},
    {name:"Premium Dubai",price:"$1800",img:"images/dubai.jpg",includes:["4 Nights Hotel","All Meals","Burj Khalifa Entry"]},
    {name:"Luxury Dubai",price:"$2700",img:"images/dubai.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Burj Khalifa Entry","Airport Pickup"]}
  ]},
  {city:"Barcelona, Spain", img:"images/barcelona.jpg", pkgs:[
    {name:"City Highlights",price:"$820",img:"images/barcelona.jpg",includes:["3 Nights Hotel","Breakfast","Sagrada Familia","Park Guell"]},
    {name:"Premium Barcelona",price:"$1550",img:"images/barcelona.jpg",includes:["4 Nights Hotel","All Meals","Beach Access"]},
    {name:"Luxury Barcelona",price:"$2050",img:"images/barcelona.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Beach Access","Airport Pickup"]}
  ]},
  {city:"Istanbul,Turkey", img:"images/istanbul.jpg", pkgs:[
    {name:"Historic Istanbul",price:"$780",img:"images/istanbul.jpg",includes:["3 Nights Hotel","Breakfast","Hagia Sophia","Bosphorus Cruise"]},
    {name:"Premium Istanbul",price:"$1600",img:"images/istanbul.jpg",includes:["4 Nights Hotel","City Tour","Shopping"]},
    {name:"Luxury Istanbul",price:"$2150",img:"images/istanbul.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Shopping Tour","Airport Pickup"]}
  ]},
  {city:"Rio de Janeiro, Brazil", img:"images/riodejaneiro.jpg", pkgs:[
    {name:"Beach Tour",price:"$900",img:"images/riodejaneiro.jpg",includes:["3 Nights Hotel","Breakfast","Copacabana","Christ the Redeemer"]}, 
    {name:"Premium Rio",price:"$1600",img:"images/riodejaneiro.jpg",includes:["4 Nights Hotel","All Meals","Samba Show"]},
    {name:"Luxury Rio",price:"$2400",img:"images/riodejaneiro.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Samba Show","Airport Pickup"]}
  ]},
  {city:"Venice, Italy", img:"images/venice.jpg", pkgs:[
    {name:"Romantic Venice",price:"$850",img:"images/venice.jpg",includes:["3 Nights Hotel","Breakfast","Gondola Ride","City Tour"]},
    {name:"Premium Venice",price:"$1550",img:"images/venice.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Venice",price:"$2200",img:"images/venice.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","City Tour","Airport Pickup"]}
  ]},
  {city:"Amsterdam, Netherlands", img:"images/amsterdam.jpg", pkgs:[
    {name:"City Explorer",price:"$800",img:"images/amsterdam.jpg",includes:["3 Nights Hotel","Breakfast","Canal Tour","Museum Entry"]},
    {name:"Premium Amsterdam",price:"$1500",img:"images/amsterdam.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Stay",price:"$2100",img:"images/amsterdam.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","City Tour","Airport Pickup"]}
  ]},
  {city:"Prague, Czech Republic", img:"images/prague.jpg", pkgs:[
    {name:"Historic Prague",price:"$780",img:"images/prague.jpg",includes:["3 Nights Hotel","Breakfast","Old Town Tour","Castle Visit"]},
    {name:"Premium Prague",price:"$1550",img:"images/prague.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Prague",price:"$2100",img:"images/prague.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Castle Visit","Airport Pickup"]}
  ]},
  {city:"Berlin, Germany", img:"images/berlin.jpg", pkgs:[
    {name:"City Tour Berlin",price:"$800",img:"images/berlin.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Museum Island"]},
    {name:"Premium Berlin",price:"$1500",img:"images/berlin.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Berlin",price:"$2100",img:"images/berlin.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","City Tour","Airport Pickup"]}
  ]},
  {city:"Lisbon, Portugal", img:"images/lisbon.jpg", pkgs:[
    {name:"Lisbon Highlights",price:"$780",img:"images/lisbon.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Belem Tower"]},
    {name:"Premium Lisbon",price:"$1550",img:"images/lisbon.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Lisbon",price:"$2100",img:"images/lisbon.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Belem Tower","Airport Pickup"]}
  ]},
  {city:"Moscow, Russia", img:"images/moscow.jpg", pkgs:[
    {name:"Moscow Tour",price:"$800",img:"images/moscow.jpg",includes:["3 Nights Hotel","Breakfast","Red Square","Kremlin Entry"]},
    {name:"Premium Moscow",price:"$1500",img:"images/moscow.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Moscow",price:"$2100",img:"images/moscow.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","City Tour","Airport Pickup"]}
  ]},
  {city:"Bangkok, Thailand", img:"images/bangkok.jpg", pkgs:[
    {name:"Bangkok Explorer",price:"$750",img:"images/bangkok.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Temple Visit"]},
    {name:"Premium Bangkok",price:"$1400",img:"images/bangkok.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Bangkok",price:"$2000",img:"images/bangkok.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Temple Visit","Airport Pickup"]}
  ]},
  {city:"Hong Kong, China", img:"images/hongkong.jpg", pkgs:[
    {name:"City Highlights",price:"$800",img:"images/hongkong.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Victoria Peak"]},
    {name:"Premium Hong Kong",price:"$1500",img:"images/hongkong.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Hong Kong",price:"$2100",img:"images/hongkong.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","City Tour","Airport Pickup"]}
  ]},
  {city:"Singapore, Singapore", img:"images/singapore.jpg", pkgs:[
    {name:"Singapore Explorer",price:"$850",img:"images/singapore.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Marina Bay Sands"]},
    {name:"Premium Singapore",price:"$1550",img:"images/singapore.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Singapore",price:"$2200",img:"images/singapore.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Marina Bay Sands","Airport Pickup"]}
  ]},
  {city:"Seoul, South Korea", img:"images/seoul.jpg", pkgs:[
    {name:"Seoul City Tour",price:"$800",img:"images/seoul.jpg",includes:["3 Nights Hotel","Breakfast","City Tour","Palaces Visit"]},
    {name:"Premium Seoul",price:"$1500",img:"images/seoul.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Seoul",price:"$2100",img:"images/seoul.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Palaces Visit","Airport Pickup"]}
  ]},
  {city:"Cairo, Egypt", img:"images/cairo.jpg", pkgs:[
    {name:"Pyramids Tour",price:"$780",img:"images/cairo.jpg",includes:["3 Nights Hotel","Breakfast","Pyramids Visit","City Tour"]},
    {name:"Premium Cairo",price:"$1550",img:"images/cairo.jpg",includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Cairo",price:"$2100",img:"images/cairo.jpg",includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Pyramids Visit","Airport Pickup"]}
  ]},
    {city:"Vienna, Austria", img:"images/vienna.jpg", pkgs:[
    {name:"Classic Vienna", price:"$800", img:"images/vienna.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Opera House Visit"]},
    {name:"Premium Vienna", price:"$1500", img:"images/vienna.jpg", includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Vienna", price:"$2200", img:"images/vienna.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Opera Visit","Airport Pickup"]}
  ]},
  {city:"Athens, Greece", img:"images/athens.jpg", pkgs:[
    {name:"Historic Athens", price:"$780", img:"images/athens.jpg", includes:["3 Nights Hotel","Breakfast","Acropolis Tour","City Walk"]},
    {name:"Premium Athens", price:"$1550", img:"images/athens.jpg", includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Athens", price:"$2100", img:"images/athens.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Acropolis & Museum Tour","Airport Pickup"]}
  ]},
  {city:"Cape Town, South Africa", img:"images/capetown.jpg", pkgs:[
    {name:"Explorer Cape Town", price:"$850", img:"images/capetown.jpg", includes:["3 Nights Hotel","Breakfast","Table Mountain","City Tour"]},
    {name:"Premium Cape Town", price:"$1550", img:"images/capetown.jpg", includes:["4 Nights Hotel","All Meals","City Tour","Winelands Visit"]},
    {name:"Luxury Cape Town", price:"$2200", img:"images/capetown.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Winelands","Airport Pickup"]}
  ]},
  {city:"Marrakech, Morocco", img:"images/marrakech.jpg", pkgs:[
    {name:"Marrakech Tour", price:"$800", img:"images/marrakech.jpg", includes:["3 Nights Hotel","Breakfast","Medina Tour","Market Visit"]},
    {name:"Premium Marrakech", price:"$1500", img:"images/marrakech.jpg", includes:["4 Nights Hotel","All Meals","City Tour"]},
    {name:"Luxury Marrakech", price:"$2100", img:"images/marrakech.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Desert Excursion","Airport Pickup"]}
  ]},
  {city:"Buenos Aires, Argentina", img:"images/buenosaires.jpg", pkgs:[
    {name:"Buenos Aires Highlights", price:"$850", img:"images/buenosaires.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Tango Show"]},
    {name:"Premium Buenos Aires", price:"$1600", img:"images/buenosaires.jpg", includes:["4 Nights Hotel","All Meals","City Tour","Tango Show"]},
    {name:"Luxury Buenos Aires", price:"$2300", img:"images/buenosaires.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Tango Show","Airport Pickup"]}
  ]},
  {city:"Oslo, Norway", img:"images/oslo.jpg", pkgs:[
  {name:"Budget Oslo", price:"$900", img:"images/oslo.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Oslo", price:"$1600", img:"images/oslo.jpg", includes:["4 Nights Hotel","City Tour","Vigeland Park","Fjord Cruise"]},
  {name:"Luxury Oslo", price:"$2300", img:"images/oslo.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Norwegian Fjords Trip","Airport Pickup"]}
]},
{city:"Stockholm, Sweden", img:"images/stockholm.jpg", pkgs:[
  {name:"Budget Stockholm", price:"$900", img:"images/stockholm.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Stockholm", price:"$1600", img:"images/stockholm.jpg", includes:["4 Nights Hotel","City Tour","Vasa Museum","Archipelago Tour"]},
  {name:"Luxury Stockholm", price:"$2300", img:"images/stockholm.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Royal Palace Visit","Airport Pickup"]}
]},
{city:"Copenhagen, Denmark", img:"images/copenhagen.jpg", pkgs:[
  {name:"Budget Copenhagen", price:"$850", img:"images/copenhagen.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Copenhagen", price:"$1550", img:"images/copenhagen.jpg", includes:["4 Nights Hotel","City Tour","Tivoli Gardens","Nyhavn Canal Tour"]},
  {name:"Luxury Copenhagen", price:"$2250", img:"images/copenhagen.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Castles Tour","Airport Pickup"]}
]},
{city:"Helsinki, Finland", img:"images/helsinki.jpg", pkgs:[
  {name:"Budget Helsinki", price:"$850", img:"images/helsinki.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Helsinki", price:"$1550", img:"images/helsinki.jpg", includes:["4 Nights Hotel","City Tour","Suomenlinna Fortress","Design District Visit"]},
  {name:"Luxury Helsinki", price:"$2250", img:"images/helsinki.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Archipelago Cruise","Airport Pickup"]}
]},
{city:"Warsaw, Poland", img:"images/warsaw.jpg", pkgs:[
  {name:"Budget Warsaw", price:"$800", img:"images/warsaw.jpg", includes:["3 Nights Hotel","Breakfast","Old Town Tour"]},
  {name:"Premium Warsaw", price:"$1500", img:"images/warsaw.jpg", includes:["4 Nights Hotel","City Tour","Royal Castle Visit"]},
  {name:"Luxury Warsaw", price:"$2200", img:"images/warsaw.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Wilanow Palace","Airport Pickup"]}
]},
{city:"Budapest, Hungary", img:"images/budapest.jpg", pkgs:[
  {name:"Budget Budapest", price:"$850", img:"images/budapest.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Buda Castle Visit"]},
  {name:"Premium Budapest", price:"$1550", img:"images/budapest.jpg", includes:["4 Nights Hotel","City Tour","Thermal Baths","Danube Cruise"]},
  {name:"Luxury Budapest", price:"$2250", img:"images/budapest.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Wine Tasting","Airport Pickup"]}
]},
{city:"Zurich, Switzerland", img:"images/zurich.jpg", pkgs:[
  {name:"Budget Zurich", price:"$900", img:"images/zurich.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Zurich", price:"$1600", img:"images/zurich.jpg", includes:["4 Nights Hotel","City Tour","Lake Zurich Cruise"]},
  {name:"Luxury Zurich", price:"$2300", img:"images/zurich.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Alps Day Trip","Airport Pickup"]}
]},
{city:"Edinburgh, Scotland", img:"images/edinburgh.jpg", pkgs:[
  {name:"Budget Edinburgh", price:"$850", img:"images/edinburgh.jpg", includes:["3 Nights Hotel","Breakfast","Old Town Tour"]},
  {name:"Premium Edinburgh", price:"$1550", img:"images/edinburgh.jpg", includes:["4 Nights Hotel","City Tour","Edinburgh Castle Visit"]},
  {name:"Luxury Edinburgh", price:"$2250", img:"images/edinburgh.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Loch Ness Trip","Airport Pickup"]}
]},
{city:"Dublin, Ireland", img:"images/dublin.jpg", pkgs:[
  {name:"Budget Dublin", price:"$800", img:"images/dublin.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Dublin", price:"$1500", img:"images/dublin.jpg", includes:["4 Nights Hotel","City Tour","Guinness Storehouse","Trinity College"]},
  {name:"Luxury Dublin", price:"$2200", img:"images/dublin.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Cliffs of Moher Trip","Airport Pickup"]}
]},
{city:"Kuala Lumpur, Malaysia", img:"images/kualalumpur.jpg", pkgs:[
  {name:"Budget KL", price:"$700", img:"images/kualalumpur.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium KL", price:"$1300", img:"images/kualalumpur.jpg", includes:["4 Nights Hotel","City Tour","Petronas Towers Visit"]},
  {name:"Luxury KL", price:"$2000", img:"images/kualalumpur.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Batu Caves Trip","Airport Pickup"]}
]},
{city:"Jakarta, Indonesia", img:"images/jakarta.jpg", pkgs:[
  {name:"Budget Jakarta", price:"$700", img:"images/jakarta.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Jakarta", price:"$1300", img:"images/jakarta.jpg", includes:["4 Nights Hotel","City Tour","National Monument Visit"]},
  {name:"Luxury Jakarta", price:"$2000", img:"images/jakarta.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Thousand Islands Trip","Airport Pickup"]}
]},
{city:"Manila, Philippines", img:"images/manila.jpg", pkgs:[
  {name:"Budget Manila", price:"$700", img:"images/manila.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Manila", price:"$1300", img:"images/manila.jpg", includes:["4 Nights Hotel","City Tour","Intramuros Visit"]},
  {name:"Luxury Manila", price:"$2000", img:"images/manila.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Tagaytay & Taal Lake Trip","Airport Pickup"]}
]},
{city:"Delhi, India", img:"images/delhi.jpg", pkgs:[
  {name:"Budget Delhi", price:"$650", img:"images/delhi.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Red Fort Visit"]},
  {name:"Premium Delhi", price:"$1200", img:"images/delhi.jpg", includes:["4 Nights Hotel","City Tour","Qutub Minar Visit","Humayun's Tomb"]},
  {name:"Luxury Delhi", price:"$1900", img:"images/delhi.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Agra Day Trip","Airport Pickup"]}
]},
{city:"San Francisco, USA", img:"images/sanfrancisco.jpg", pkgs:[
  {name:"Budget SF", price:"$900", img:"images/sanfrancisco.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Golden Gate Bridge Visit"]},
  {name:"Premium SF", price:"$1600", img:"images/sanfrancisco.jpg", includes:["4 Nights Hotel","City Tour","Alcatraz Tour","Cable Car Ride"]},
  {name:"Luxury SF", price:"$2300", img:"images/sanfrancisco.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Wine Country Tour","Airport Pickup"]}
]},
{city:"Vancouver, Canada", img:"images/vancouver.jpg", pkgs:[
  {name:"Budget Vancouver", price:"$850", img:"images/vancouver.jpg", includes:["3 Nights Hotel","Breakfast","Stanley Park Tour"]},
  {name:"Premium Vancouver", price:"$1550", img:"images/vancouver.jpg", includes:["4 Nights Hotel","City Tour","Granville Island Visit","Grouse Mountain"]},
  {name:"Luxury Vancouver", price:"$2250", img:"images/vancouver.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Whistler Day Trip","Airport Pickup"]}
]},
{city:"Mexico City, Mexico", img:"images/mexicocity.jpg", pkgs:[
  {name:"Budget Mexico City", price:"$800", img:"images/mexicocity.jpg", includes:["3 Nights Hotel","Breakfast","Historic Center Tour"]},
  {name:"Premium Mexico City", price:"$1500", img:"images/mexicocity.jpg", includes:["4 Nights Hotel","City Tour","Frida Kahlo Museum Visit"]},
  {name:"Luxury Mexico City", price:"$2200", img:"images/mexicocity.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Teotihuacan Pyramids Trip","Airport Pickup"]}
]},
{city:"Havana, Cuba", img:"images/havana.jpg", pkgs:[
  {name:"Budget Havana", price:"$700", img:"images/havana.jpg", includes:["3 Nights Hotel","Breakfast","Old Havana Walking Tour"]},
  {name:"Premium Havana", price:"$1300", img:"images/havana.jpg", includes:["4 Nights Hotel","City Tour","Classic Car Ride","Cultural Show"]},
  {name:"Luxury Havana", price:"$2000", img:"images/havana.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Beach Trip","Airport Pickup"]}
]},
{city:"Lima, Peru", img:"images/lima.jpg", pkgs:[
  {name:"Budget Lima", price:"$750", img:"images/lima.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Historic Center"]},
  {name:"Premium Lima", price:"$1400", img:"images/lima.jpg", includes:["4 Nights Hotel","City Tour","Larco Museum","Miraflores Tour"]},
  {name:"Luxury Lima", price:"$2100", img:"images/lima.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Paracas & Ballestas Islands Trip","Airport Pickup"]}
]},
{city:"Santiago, Chile", img:"images/santiago.jpg", pkgs:[
  {name:"Budget Santiago", price:"$800", img:"images/santiago.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Cerro San Cristobal"]},
  {name:"Premium Santiago", price:"$1500", img:"images/santiago.jpg", includes:["4 Nights Hotel","City Tour","Wine Valley Visit"]},
  {name:"Luxury Santiago", price:"$2200", img:"images/santiago.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Andes Mountains Trip","Airport Pickup"]}
]},
{city:"Quito, Ecuador", img:"images/quito.jpg", pkgs:[
  {name:"Budget Quito", price:"$800", img:"images/quito.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Quito", price:"$1500", img:"images/quito.jpg", includes:["4 Nights Hotel","City Tour","Middle of the World Visit"]},
  {name:"Luxury Quito", price:"$2200", img:"images/quito.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Galapagos Excursion","Airport Pickup"]}
]},
{city:"Reykjavik, Iceland", img:"images/reykjavik.jpg", pkgs:[
  {name:"Budget Reykjavik", price:"$900", img:"images/reykjavik.jpg", includes:["3 Nights Hotel","Breakfast","City Tour"]},
  {name:"Premium Reykjavik", price:"$1600", img:"images/reykjavik.jpg", includes:["4 Nights Hotel","City Tour","Golden Circle Tour"]},
  {name:"Luxury Reykjavik", price:"$2300", img:"images/reykjavik.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Northern Lights Tour","Airport Pickup"]}
]},
{city:"Los Angeles, USA", img:"images/losangeles.jpg", pkgs:[
  {name:"Budget LA", price:"$950", img:"images/losangeles.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Hollywood Walk of Fame"]},
  {name:"Premium LA", price:"$1700", img:"images/losangeles.jpg", includes:["4 Nights Hotel","City Tour","Universal Studios Visit","Santa Monica Beach"]},
  {name:"Luxury LA", price:"$2400", img:"images/losangeles.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Beverly Hills Tour","Airport Pickup"]}
]},
{city:"Montreal, Canada", img:"images/montreal.jpg", pkgs:[
  {name:"Budget Montreal", price:"$800", img:"images/montreal.jpg", includes:["3 Nights Hotel","Breakfast","Old Montreal Tour"]},
  {name:"Premium Montreal", price:"$1500", img:"images/montreal.jpg", includes:["4 Nights Hotel","City Tour","Mount Royal Visit","Museum Pass"]},
  {name:"Luxury Montreal", price:"$2200", img:"images/montreal.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","St. Joseph’s Oratory","Airport Pickup"]}
]},
{city:"Mumbai, India", img:"images/mumbai.jpg", pkgs:[
  {name:"Budget Mumbai", price:"$650", img:"images/mumbai.jpg", includes:["3 Nights Hotel","Breakfast","City Tour","Gateway of India"]},
  {name:"Premium Mumbai", price:"$1200", img:"images/mumbai.jpg", includes:["4 Nights Hotel","City Tour","Elephanta Caves Visit","Marine Drive"]},
  {name:"Luxury Mumbai", price:"$1900", img:"images/mumbai.jpg", includes:["5 Nights 5-Star Hotel","All Meals","Private Guide","Sanjay Gandhi National Park Trip","Airport Pickup"]}
]}

   
];



// ---------- Top Destinations ----------
const topDestinations = packages.slice(0,10);
const destContainer = document.getElementById('destinationsContainer');
if(destContainer){
  topDestinations.forEach(city=>{
    const el=document.createElement('div');
    el.className='card';
    el.innerHTML=`<img src="${city.img}"><div class="content"><h3>${city.city}</h3><p>Popular destination</p></div>`;
    destContainer.appendChild(el);
  });
}

// ---------- Packages Section ----------
const citiesContainer = document.getElementById('citiesContainer');
function renderCities(list){
  if(!citiesContainer) return;
  citiesContainer.innerHTML='';
  list.forEach(city=>{
    const el=document.createElement('div');
    el.className='card';
    el.innerHTML=`
      <img src="${city.img}">
      <div class="content">
        <h3>${city.city}</h3>
        <p>Click to view packages</p>
      </div>
      <div class="btn">
        <button onclick="openModal('${city.city}')">View Packages</button>
      </div>`;
    citiesContainer.appendChild(el);
  });
}
renderCities(packages);

// Search filter
const searchInput = document.getElementById('searchInput');
if(searchInput){
  searchInput.addEventListener('input',e=>{
    const val=e.target.value.toLowerCase();
    renderCities(packages.filter(c=>c.city.toLowerCase().includes(val)));
  });
}

// ---------- Booking Dropdown ----------
const packageDropdown = document.getElementById('packageInput');
if(packageDropdown){
  packages.forEach(city=>{
    city.pkgs.forEach(p=>{
      const opt = document.createElement('option');
      opt.value = `${city.city} - ${p.name}`;
      opt.textContent = `${city.city} - ${p.name} — ${p.price}`;
      packageDropdown.appendChild(opt);
    });
  });

  // Auto-fill if selectedPackage exists in localStorage
  window.addEventListener('DOMContentLoaded',()=>{
    const selected = localStorage.getItem('selectedPackage');
    if(selected){
      packageDropdown.value = selected;
      packageDropdown.scrollIntoView({behavior:'smooth'});
      localStorage.removeItem('selectedPackage');
    }
  });
}

// ---------- Modal ----------
const modal=document.getElementById('packageModal');
const modalCity=document.getElementById('modalCity');
const modalPackages=document.getElementById('modalPackages');
function openModal(cityName){
  const city=packages.find(c=>c.city===cityName);
  if(!city || !modal) return;
  modalCity.textContent = city.city + " — Packages";
  modalPackages.innerHTML = '';
  city.pkgs.forEach((p,i)=>{
    const item=document.createElement('div');
    item.className='package-item';
    item.style.animationDelay = `${i*0.1}s`;
    item.innerHTML = `
      <img src="${p.img}">
      <div class="package-info">
        <strong>${p.name}</strong>
        <div class="price">${p.price}</div>
        <ul class="includes">${p.includes.map(i=>`<li>${i}</li>`).join('')}</ul>
      </div>
      <button onclick="bookPackage('${city.city} - ${p.name}')">Book Now</button>`;
    modalPackages.appendChild(item);
  });
  modal.style.display='flex';
}
function closeModal(){if(modal) modal.style.display='none'}
window.onclick = e => {if(e.target===modal) closeModal();}

// ---------- Book Package ----------
function bookPackage(selected){
  localStorage.setItem('selectedPackage', selected);
  window.location.href = "booking.html";
}

// ---------- Confirm Booking ----------
const confirmBtn = document.getElementById('confirmBooking');
if(confirmBtn){
  confirmBtn.onclick = ()=>{
    const pkg = packageDropdown.value;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const start = document.getElementById('start').value;
    const travelers = document.getElementById('travelers').value;

    // Validation
    if(!pkg || !name || !email || !phone || !start || !travelers){
      alert("Please fill all fields correctly!");
      return;
    }

    // Simple email & phone check
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    const phonePattern = /^[0-9]{10,15}$/; // simple number check
    if(!emailPattern.test(email)) return alert("Enter a valid email!");
    if(!phonePattern.test(phone)) return alert("Enter a valid phone number!");

    alert(`Booking Confirmed!\nPackage: ${pkg}`);
  }
}

// Hardcoded admin accounts
const admins = [
  {username: "admin1", password: "admin123"}
];

document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;

  if(role === 'admin'){
    const admin = admins.find(a => a.username === username && a.password === password);
    if(admin){
      window.location.href = "admin-home.html";
    } else {
      document.getElementById('error').innerText = "Invalid admin credentials!";
    }
  } else {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    if(user){
      window.location.href = "index.html";
    } else {
      document.getElementById('error').innerText = "Invalid user credentials!";
    }
  }
});
// Get elements
const addBtn = document.getElementById('addPackageBtn');
const packageName = document.getElementById('packageName');
const packagePrice = document.getElementById('packagePrice');
const tableBody = document.querySelector('#packagesTable tbody');

// Load packages from localStorage
let pkgs = JSON.parse(localStorage.getItem('pkgs')) || [];

// Render packages in table
function renderPackages() {
  tableBody.innerHTML = '';
  pkgs.forEach((p, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><input type="text" value="${p.name}" class="editName"></td>
      <td><input type="text" value="${p.price}" class="editPrice"></td>
      <td>
        <button class="saveBtn" data-index="${index}">Save</button>
        <button class="deleteBtn" data-index="${index}">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add new package
addBtn.addEventListener('click', () => {
  const name = packageName.value.trim();
  const price = packagePrice.value.trim();
  if (name && price) {
    pkgs.push({ name, price });
    localStorage.setItem('pkgs', JSON.stringify(pkgs));
    packageName.value = '';
    packagePrice.value = '';
    renderPackages();
  } else {
    alert('Please enter package name and price.');
  }
});

// Save or Delete packages
tableBody.addEventListener('click', (e) => {
  const index = e.target.dataset.index;
  if (e.target.classList.contains('saveBtn')) {
    const row = e.target.closest('tr');
    const name = row.querySelector('.editName').value.trim();
    const price = row.querySelector('.editPrice').value.trim();
    if (name && price) {
      pkgs[index] = { name, price };
      localStorage.setItem('pkgs', JSON.stringify(pkgs));
      renderPackages();
    } else {
      alert('Please enter valid data.');
    }
  }
  if (e.target.classList.contains('deleteBtn')) {
    if (confirm('Are you sure you want to delete this package?')) {
      pkgs.splice(index, 1);
      localStorage.setItem('pkgs', JSON.stringify(pkgs));
      renderPackages();
    }
  }
});

// Initial render
renderPackages();
