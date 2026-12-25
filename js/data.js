// Sunday (last item) is "today". Edit these values to use your own data.
const DAYS = ["M","T","W","T","F","S","S"];
const CARDS = [
 {id:"heart",title:"Heart Rate",color:"#f23d5c",unit:"bpm",note:"Resting Rate",type:"line",values:[82,76,78,75,77,74,72],
  icon:'<path fill="currentColor" d="M12 21C-6 10 4-1 12 6c8-7 18 4 0 15z"/><path d="M5 12h4l2-3 3 6 2-3h3" fill="none" stroke="#fff" stroke-width="1.6"/>'},
 {id:"sleep",title:"Sleep",color:"#4b3fe0",unit:"hr",note:"Insomniac",type:"rings",values:[7.20,5.10,7.45,7.05,4.80,5.30,3.57],fill:[1,.65,1,1,.65,.65,1],ok:[1,0,1,1,0,0,1],
  icon:'<path d="M3 3h9L3 10h9M13 12h8l-8 5h8M5 16h5l-5 5h5" fill="none" stroke="currentColor" stroke-width="2"/>'},
 {id:"weight",title:"Weight",color:"#f97316",unit:"kg",note:"Stable weight",type:"bars",values:[70.2,69.9,70.6,70.9,70.1,69.8,70],fill:[50,33,75,92,40,24,40],
  icon:'<rect x="2" y="3" width="20" height="19" rx="6" fill="currentColor"/><rect x="7" y="7" width="10" height="5" rx="2" fill="none" stroke="#fff" stroke-width="2"/>'},
 {id:"water",title:"Hydration",color:"#2563eb",unit:"ml",note:"On Track",type:"stack",values:[2100,1400,1100,1550,1850,2100,1285],fill:[100,68,52,75,88,100,62],
  icon:'<path fill="currentColor" d="M4 2h16v4H4zM5 8h14l-2 14H7z"/>'},
 {id:"bp",title:"Blood Pressure",color:"#a855f7",unit:"mmHg",note:"Stable Range",type:"range",values:["118/76","122/79","120/78","132/84","135/86","134/85","128/80"],
  fill:[[0,18],[0,52],[0,38],[45,55],[80,20],[68,32],[0,35]],
  icon:'<path fill="currentColor" d="M12 2c5 5 8 9 8 12a8 8 0 01-16 0c0-3 3-7 8-12z"/>'},
 {id:"food",title:"Nutrition",color:"#5c9e0e",unit:"kcal",note:"On Track",type:"dots",values:[1850,1200,1780,1640,900,1100,998],fill:["011","001","011","110","000","100","110"],
  icon:'<path fill="currentColor" d="M21 3C9 3 4 9 6 18c10 2 16-4 15-15z"/><path d="M3 22L15 9" stroke="#fff" stroke-width="1.6"/><path d="M3 22l4-4" stroke="currentColor" stroke-width="2"/>'}
];
