/* Datos de país de origen y género para los festivales en revisión.
 * Fuentes: anuncios oficiales de Sónar y Bilbao BBK Live; biografías de
 * artistas, sellos y salas. Los campos sin verificar permanecen vacíos.
 * https://sonar.es/es/noticias/viva-sonar-primeros-30-nombres-vuelta-sonar-de-dia
 * https://bilbaobbklive.com/en/the-xx-pixies-teddy-swims-and-the-war-on-drugs-lead-the-first-lineup-announcement-for-bilbao-bbk-live-2027/
 * https://bilbaobbklive.com/lykke-li-of-monsters-and-men-vetusta-morla-y-mas-se-suman-al-cartel-de-bilbao-bbk-live/
 */
'use strict';
(() => {
  const additions = {
  "Adriana Lopez presents Suut": {
    "countries": [
      "CO"
    ],
    "genres": [
      "Drum and Bass",
      "Techno"
    ]
  },
  "Aurora Halal live": {
    "countries": [
      "US"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Bonobo": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Electronic",
      "Downtempo"
    ]
  },
  "Busy P b2b Girl Ultra": {
    "countries": [
      "FR",
      "MX"
    ],
    "genres": [
      "Electronic",
      "House",
      "R&B"
    ]
  },
  "Carl Cox": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Techno",
      "House"
    ]
  },
  "Collabs3000 (Chris Liebing & Speedy J)": {
    "countries": [
      "DE",
      "NL"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Cornelius": {
    "countries": [
      "JP"
    ],
    "genres": [
      "Electronic",
      "Experimental",
      "Pop"
    ]
  },
  "Disobey Sound System": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Electronic",
      "Club"
    ]
  },
  "Donato Dozzy & Batu": {
    "countries": [
      "IT",
      "GB"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Drizzyclare": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Electronic",
      "Club"
    ]
  },
  "Ehua & Flore": {
    "countries": [
      "IT",
      "FR"
    ],
    "genres": [
      "Electronic",
      "Bass",
      "Drum and Bass"
    ]
  },
  "Frost Children": {
    "countries": [
      "US"
    ],
    "genres": [
      "Electronic",
      "Pop"
    ]
  },
  "Funk Assault": {
    "countries": [
      "CH",
      "IT"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Goldie live": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Drum and Bass",
      "Electronic"
    ]
  },
  "Honey Dijon presents Sinister": {
    "countries": [
      "US"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Jessie Ware": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Pop",
      "Soul",
      "Disco"
    ]
  },
  "Job Jobse": {
    "countries": [
      "NL"
    ],
    "genres": [
      "Electronic",
      "House"
    ]
  },
  "Kaitlyn Aurelia Smith": {
    "countries": [
      "US"
    ],
    "genres": [
      "Electronic",
      "Experimental"
    ]
  },
  "KI/KI": {
    "countries": [
      "NL"
    ],
    "genres": [
      "Techno",
      "Trance",
      "Electronic"
    ]
  },
  "Kristina": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Reggaeton",
      "Urbano"
    ]
  },
  "Opal Sunn": {
    "countries": ["JP"],
    "genres": [
      "Electronic",
      "House"
    ]
  },
  "Oscar Mulero": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Peggy Gou": {
    "countries": [
      "KR"
    ],
    "genres": [
      "House",
      "Electronic"
    ]
  },
  "Romy DJ set": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Electronic",
      "House",
      "Pop"
    ]
  },
  "SALOME": {
    "countries": [
      "GE"
    ],
    "genres": [
      "Techno",
      "Electro"
    ]
  },
  "Tash LC": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Electronic",
      "Bass"
    ]
  },
  "TK MAMI": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Trap",
      "Hip Hop"
    ]
  },
  "Tokischa": {
    "countries": [
      "DO"
    ],
    "genres": [
      "Dembow",
      "Reggaeton",
      "Rap"
    ]
  },
  "Yu Su": {
    "countries": [
      "CN",
      "CA"
    ],
    "genres": [
      "Electronic",
      "Ambient"
    ]
  },
  "Yung Lean": {
    "countries": [
      "SE"
    ],
    "genres": [
      "Hip Hop",
      "Cloud Rap"
    ]
  },
  "1111": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Electronic",
      "Experimental"
    ]
  },
  "alt-J": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Rock",
      "Alternative Rock"
    ]
  },
  "Amelie Lens presents AURA": {
    "countries": [
      "BE"
    ],
    "genres": [
      "Techno",
      "Electronic"
    ]
  },
  "Antony Szmierek": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Spoken Word",
      "Hip Hop",
      "Dance"
    ]
  },
  "Ari Abdul": {
    "countries": [
      "US"
    ],
    "genres": [
      "Pop",
      "Alternative Pop"
    ]
  },
  "Barry B": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Pop",
      "Alternative"
    ]
  },
  "Club Romántico: Dngdngdng b2b Florentino": {
    "countries": [
      "PE",
      "CO"
    ],
    "genres": [
      "Techno",
      "Bass",
      "Dembow"
    ]
  },
  "DJ Shadow celebrates 30 years of Endtroducing…..": {
    "countries": [
      "US"
    ],
    "genres": [
      "Hip Hop",
      "Electronic",
      "Trip Hop"
    ]
  },
  "Fat Dog": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Punk",
      "Electronic"
    ]
  },
  "Genesis Owusu": {
    "countries": [
      "GH",
      "AU"
    ],
    "genres": [
      "Hip Hop",
      "Funk",
      "Soul"
    ]
  },
  "Indabe": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Pop Rock",
      "Alternative Rock"
    ]
  },
  "Jack Johnson": {
    "countries": [
      "US"
    ],
    "genres": [
      "Folk",
      "Singer-songwriter",
      "Rock"
    ]
  },
  "KEO": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Alternative Rock",
      "Indie Rock"
    ]
  },
  "LAAZA": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Alternative Pop",
      "Electronic",
      "Folk"
    ]
  },
  "Los Bitchos": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Cumbia",
      "Psychedelic Rock",
      "Surf"
    ]
  },
  "Lykke Li": {
    "countries": [
      "SE"
    ],
    "genres": [
      "Pop",
      "Indie Pop"
    ]
  },
  "Mala Gestión": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Punk Rock"
    ]
  },
  "MARTIN": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Pop"
    ]
  },
  "Merina Gris": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Pop",
      "Electronic"
    ]
  },
  "Mustbejohn": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie",
      "Electronic",
      "Hip Hop"
    ]
  },
  "Nøgen": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Folk Pop"
    ]
  },
  "Of Monsters and Men": {
    "countries": [
      "IS"
    ],
    "genres": [
      "Indie Folk",
      "Indie Rock"
    ]
  },
  "Oxis": {
    "countries": ["US"],
    "genres": [
      "Electronic"
    ]
  },
  "Paris Jackson": {
    "countries": [
      "US"
    ],
    "genres": [
      "Folk",
      "Rock"
    ]
  },
  "Pixies": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Rock",
      "Indie Rock"
    ]
  },
  "Saint Levant": {
    "countries": [
      "PS"
    ],
    "genres": [
      "Pop",
      "Hip Hop",
      "R&B"
    ]
  },
  "Sanguijuelas del Guadiana": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Rock"
    ]
  },
  "Sexy Zebras": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Rock"
    ]
  },
  "Sofia & The Antoinettes": {
    "countries": ["GB"],
    "genres": [
      "Alternative Pop",
      "Singer-songwriter"
    ]
  },
  "Sofia Isella": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Pop"
    ]
  },
  "SUA": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Alternative Rock"
    ]
  },
  "Teddy Swims": {
    "countries": [
      "US"
    ],
    "genres": [
      "Soul",
      "R&B",
      "Pop"
    ]
  },
  "The War on Drugs": {
    "countries": [
      "US"
    ],
    "genres": [
      "Indie Rock",
      "Rock"
    ]
  },
  "The Womack Sisters": {
    "countries": [
      "US"
    ],
    "genres": [
      "Soul",
      "R&B",
      "Gospel"
    ]
  },
  "The xx": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Pop",
      "Electronic"
    ]
  },
  "TOC": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Rock"
    ]
  },
  "Triángulo de Amor Bizarro": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Alternative Rock",
      "Noise Rock"
    ]
  },
  "Two Door Cinema Club": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Rock",
      "Indie Pop"
    ]
  },
  "Vetusta Morla": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Indie Rock",
      "Alternative Rock"
    ]
  },
  "Violet Grohl": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Rock"
    ]
  },
  "Viva Suecia": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Indie Rock",
      "Rock"
    ]
  },
  "Zeatikez": {
    "countries": [
      "ES"
    ],
    "genres": ["Pop", "Rock"]
  },
  "Faith No More": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Rock",
      "Metal"
    ]
  },
  "Placebo": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Alternative Rock"
    ]
  },
  "IDLES": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Punk",
      "Post-Punk",
      "Rock"
    ]
  },
  "Kneecap": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Hip Hop",
      "Rap"
    ]
  },
  "The Mars Volta": {
    "countries": [
      "US"
    ],
    "genres": [
      "Progressive Rock",
      "Alternative Rock"
    ]
  },
  "Nothing But Thieves": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Alternative Rock"
    ]
  },
  "Primus": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Rock",
      "Funk Metal"
    ]
  },
  "Ecca Vandal": {
    "countries": [
      "AU"
    ],
    "genres": [
      "Alternative Rock",
      "Punk"
    ]
  },
  "Lambrini Girls": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Punk Rock"
    ]
  },
  "The Struts": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Rock",
      "Glam Rock"
    ]
  },
  "Perturbator": {
    "countries": [
      "FR"
    ],
    "genres": [
      "Electronic",
      "Synthwave"
    ]
  },
  "Getdown Services": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Post-Punk",
      "Electronic"
    ]
  },
  "Tame Impala": {
    "countries": [
      "AU"
    ],
    "genres": [
      "Psychedelic Rock",
      "Pop"
    ]
  },
  "RAYE": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Pop",
      "R&B",
      "Soul"
    ]
  },
  "Sombr": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Pop",
      "Indie Pop"
    ]
  },
  "Daniel Caesar": {
    "countries": [
      "CA"
    ],
    "genres": [
      "R&B",
      "Soul"
    ]
  },
  "5 Seconds of Summer": {
    "countries": [
      "AU"
    ],
    "genres": [
      "Pop Rock",
      "Pop"
    ]
  },
  "Leon Bridges": {
    "countries": [
      "US"
    ],
    "genres": [
      "Soul",
      "R&B"
    ]
  },
  "James Blake": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Electronic",
      "Soul",
      "Alternative"
    ]
  },
  "Spoon": {
    "countries": [
      "US"
    ],
    "genres": [
      "Indie Rock",
      "Alternative Rock"
    ]
  },
  "Mike D 5D": {
    "countries": [
      "US"
    ],
    "genres": [
      "Hip Hop",
      "Rock"
    ]
  },
  "Alyssa Grace": {
    "countries": [
      "US"
    ],
    "genres": [
      "Pop",
      "Singer-songwriter"
    ]
  },
  "Elle Coves": {
    "countries": ["DE", "ES"],
    "genres": [
      "Indie Pop",
      "Singer-songwriter"
    ]
  },
  "Cure For Paranoia": {
    "countries": [
      "US"
    ],
    "genres": [
      "Hip Hop",
      "Soul"
    ]
  },
  "Pond": {
    "countries": [
      "AU"
    ],
    "genres": [
      "Psychedelic Rock",
      "Indie Rock"
    ]
  },
  "Gang of Youths": {
    "countries": [
      "AU"
    ],
    "genres": [
      "Indie Rock",
      "Alternative Rock"
    ]
  },
  "Rosa Linn": {
    "countries": [
      "AM"
    ],
    "genres": [
      "Pop",
      "Singer-songwriter"
    ]
  },
  "Girl in The Year Above": {
    "countries": [
      "GB",
      "IE"
    ],
    "genres": [
      "Indie",
      "Folk"
    ]
  },
  "Bees & Honey": {
    "countries": [],
    "genres": [
      "Electronic",
      "R&B",
      "Hip Hop"
    ]
  },
  "Fantastic Negrito": {
    "countries": [
      "US"
    ],
    "genres": [
      "Blues",
      "Rock",
      "Soul"
    ]
  },
  "Kerala Dust": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Electronic",
      "Psychedelic"
    ]
  },
  "ENHYPEN": {
    "countries": [
      "KR"
    ],
    "genres": [
      "Pop",
      "K-Pop"
    ]
  },
  "The Neighbourhood": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Rock",
      "Indie Rock"
    ]
  },
  "Jungle": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Soul",
      "Funk",
      "Electronic"
    ]
  },
  "Alex Warren": {
    "countries": [
      "US"
    ],
    "genres": [
      "Pop",
      "Singer-songwriter"
    ]
  },
  "Kehlani": {
    "countries": [
      "US"
    ],
    "genres": [
      "R&B",
      "Pop"
    ]
  },
  "Foals": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Rock",
      "Alternative Rock"
    ]
  },
  "Myles Smith": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Pop",
      "Folk",
      "Singer-songwriter"
    ]
  },
  "Hot Chip": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Electronic",
      "Indie Pop"
    ]
  },
  "Angèle": {
    "countries": [
      "BE"
    ],
    "genres": [
      "Pop"
    ]
  },
  "Paris Paloma": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Folk",
      "Pop",
      "Singer-songwriter"
    ]
  },
  "Noga Erez": {
    "countries": [
      "IL"
    ],
    "genres": [
      "Electronic",
      "Pop",
      "Hip Hop"
    ]
  },
  "BETWEEN FRIENDS": {
    "countries": [
      "US"
    ],
    "genres": [
      "Indie Pop",
      "Alternative Pop"
    ]
  },
  "Maddie Ashman": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Experimental",
      "Alternative Pop"
    ]
  },
  "Gurriers": {
    "countries": [
      "IE"
    ],
    "genres": [
      "Post-Punk",
      "Rock"
    ]
  },
  "Declan McKenna": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Rock",
      "Pop"
    ]
  },
  "corto.alto": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Jazz",
      "Electronic"
    ]
  },
  "Chloe Qisha": {
    "countries": [
      "MY"
    ],
    "genres": [
      "Alternative Pop"
    ]
  },
  "Dermot Henry": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Folk",
      "Singer-songwriter"
    ]
  },
  "Janus Lester": {
    "countries": [
      "ES"
    ],
    "genres": [
      "Pop",
      "Folk",
      "Electronic"
    ]
  },
  "MICO": {
    "countries": [
      "CA"
    ],
    "genres": [
      "Pop",
      "Alternative Rock"
    ]
  },
  "The Strokes": {
    "countries": [
      "US"
    ],
    "genres": [
      "Indie Rock",
      "Rock"
    ]
  },
  "Tom Misch": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Soul",
      "Jazz",
      "R&B"
    ]
  },
  "Biffy Clyro": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Alternative Rock",
      "Rock"
    ]
  },
  "Christine and the Queens": {
    "countries": [
      "FR"
    ],
    "genres": [
      "Pop",
      "Electronic"
    ]
  },
  "Ezra Collective": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Jazz"
    ]
  },
  "Slowdive": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Shoegaze",
      "Dream Pop"
    ]
  },
  "The Avalanches (Live)": {
    "countries": [
      "AU"
    ],
    "genres": [
      "Electronic",
      "Plunderphonics"
    ]
  },
  "Balu Brigada": {
    "countries": [
      "NZ"
    ],
    "genres": [
      "Indie Pop",
      "Alternative Pop"
    ]
  },
  "Florence Road": {
    "countries": [
      "IE"
    ],
    "genres": [
      "Rock",
      "Alternative Rock"
    ]
  },
  "Rikas": {
    "countries": [
      "DE"
    ],
    "genres": [
      "Indie Pop"
    ]
  },
  "The Royston Club": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Rock"
    ]
  },
  "Keo": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Alternative Rock",
      "Indie Rock"
    ]
  },
  "The Lathums": {
    "countries": [
      "GB"
    ],
    "genres": [
      "Indie Rock"
    ]
  },
  "Brigitte Calls Me Baby": {
    "countries": [
      "US"
    ],
    "genres": [
      "Alternative Rock",
      "Indie Rock"
    ]
  }
};
  additions["Garage Flower"]={countries:[], genres:["Indie Rock", "Shoegaze"]};
  const current = window.FESTIVALFY_ARTIST_METADATA || {};
  const merged = {...current};
  for (const [name, data] of Object.entries(additions)) {
    const existing = current[name] || {};
    merged[name] = {
      ...existing,
      countries: existing.countries?.length ? existing.countries : data.countries,
      genres: existing.genres?.length ? existing.genres : data.genres
    };
  }
  window.FESTIVALFY_ARTIST_METADATA = Object.freeze(merged);
})();
