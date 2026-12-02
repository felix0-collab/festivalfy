/* Festival metadata and announced acts, checked against official sources. */
'use strict';
(function(root) {
  const DEFAULT_ID='primavera-2027';
  const entries=[
    {
      id:DEFAULT_ID,published:true,name:'Primavera Sound Barcelona 2027',shortName:'Primavera Sound 2027',
      title:['Primavera','Sound'],posterTitle:['MI PRIMAVERA','SOUND 2027'],city:'Barcelona',
      venue:'Parc del Fòrum',dates:'2–6 junio 2027',posterDates:'2–6 JUN 2027',year:2027,
      sourceUrl:'https://www.primaverasound.com/es/news/primavera-sound-barcelona-sigue-uniendo-los-puntos-de-su-25-edicion-anunciando-la-distribucion-por-dias-de-su-cartel',
      daysAnnounced:true,theme:'primavera'
    },
    {
      id:'sonar-2027',published:false,name:'Sónar Barcelona 2027',shortName:'Sónar 2027',title:['Sónar','Barcelona'],
      posterTitle:['MI SÓNAR','BARCELONA 2027'],city:'Barcelona',venue:'Barcelona · Fira Gran Via (de Noche)',
      dates:'17–19 junio 2027',posterDates:'17–19 JUN 2027',year:2027,
      sourceUrl:'https://sonar.es/es/programa/line-up',daysAnnounced:false,theme:'sonar',
      days:{'Por anunciar':[
        'Adriana Lopez presents Suut','Aurora Halal live','Bonobo','Busy P b2b Girl Ultra','Carl Cox',
        'Collabs3000 (Chris Liebing & Speedy J)','Cornelius','Disobey Sound System','Donato Dozzy & Batu',
        'Drizzyclare','Ehua & Flore','Frost Children','Funk Assault','Goldie live','Honey Dijon presents Sinister',
        'Jessie Ware','Job Jobse','Kaitlyn Aurelia Smith','KI/KI','Kristina','Opal Sunn','Oscar Mulero',
        'Peggy Gou','Romy DJ set','SALOME','Tash LC','TK MAMI','Tokischa','Yu Su','Yung Lean'
      ]},
      dayLabels:{'Por anunciar':'Artistas anunciados'},
      multiActs:{
        'Busy P b2b Girl Ultra':['Busy P','Girl Ultra'],
        'Collabs3000 (Chris Liebing & Speedy J)':['Chris Liebing','Speedy J'],
        'Donato Dozzy & Batu':['Donato Dozzy','Batu'],'Ehua & Flore':['Ehua','Flore']
      },
      aliases:{'Adriana Lopez presents Suut':'Suut','Aurora Halal live':'Aurora Halal',
        'Goldie live':'Goldie','Honey Dijon presents Sinister':'Honey Dijon','Romy DJ set':'Romy'}
    },
    {
      id:'bbk-live-2027',published:false,name:'Bilbao BBK Live 2027',shortName:'Bilbao BBK Live 2027',title:['Bilbao','BBK Live'],
      posterTitle:['MI BILBAO','BBK LIVE 2027'],city:'Bilbao',venue:'Kobetamendi',dates:'8–10 julio 2027',
      posterDates:'8–10 JUL 2027',year:2027,daysAnnounced:false,theme:'bbk',
      sourceUrl:'https://bilbaobbklive.com/lykke-li-of-monsters-and-men-vetusta-morla-y-mas-se-suman-al-cartel-de-bilbao-bbk-live/',
      days:{'Por anunciar':[
        '1111','Alcalá Norte','alt-J','Amelie Lens presents AURA','Antony Szmierek','Ari Abdul','Barry B','Bonobo',
        'Club Romántico: Dngdngdng b2b Florentino','DJ Shadow celebrates 30 years of Endtroducing…..',
        'Fat Dog','Frost Children','Genesis Owusu','Indabe','Jack Johnson','KEO','LAAZA','Los Bitchos','Lykke Li',
        'Mala Gestión','MARTIN','Merina Gris','Mustbejohn','Nøgen','Of Monsters and Men','Oxis','Paris Jackson',
        'Perfecto Miserable','Pixies','Saint Levant','Sanguijuelas del Guadiana','Sexy Zebras',
        'Sofia & The Antoinettes','Sofia Isella','SUA','Teddy Swims','The War on Drugs','The Womack Sisters',
        'The xx','TOC','Triángulo de Amor Bizarro','Two Door Cinema Club','Vetusta Morla','Violet Grohl','Viva Suecia','Zeatikez'
      ]},
      dayLabels:{'Por anunciar':'Artistas anunciados'},
      multiActs:{'Club Romántico: Dngdngdng b2b Florentino':['DNGDNGDNG','Florentino']},
      aliases:{'Amelie Lens presents AURA':'Amelie Lens','DJ Shadow celebrates 30 years of Endtroducing…..':'DJ Shadow'}
    } ,
    {
      id:'mad-cool-2027',published:false,name:'Mad Cool by Zurich 2027',shortName:'Mad Cool 2027',
      title:['Mad Cool','Madrid'],posterTitle:['MI MAD COOL','MADRID 2027'],city:'Madrid',
      venue:'Iberdrola Music',dates:'7–10 julio 2027',posterDates:'7–10 JUL 2027',year:2027,
      sourceUrl:'https://madcoolfestival.es/noticia/line-up-mad-cool-by-zurich-2027',
      daysAnnounced:true,theme:'madcool',monthShort:'JUL',
      days:{
        'Mié 7':['Faith No More','Placebo','IDLES','Kneecap','The Mars Volta','Nothing But Thieves','Primus','Ecca Vandal','Lambrini Girls','The Struts','Perturbator','Getdown Services'],
        'Jue 8':['Tame Impala','RAYE','Sombr','Daniel Caesar','5 Seconds of Summer','Leon Bridges','James Blake','Spoon','Violet Grohl','Mike D 5D','Alyssa Grace','Elle Coves','Cure For Paranoia','Pond','Gang of Youths','Rosa Linn','Girl in The Year Above','Sofia & The Antoinettes','Bees & Honey','Fantastic Negrito','Kerala Dust'],
        'Vie 9':['ENHYPEN','The Neighbourhood','Jungle','Alex Warren','Kehlani','Foals','Myles Smith','Hot Chip','Angèle','Paris Paloma','Noga Erez','BETWEEN FRIENDS','Maddie Ashman','Gurriers','Declan McKenna','corto.alto','Chloe Qisha','Dermot Henry','Janus Lester','MICO'],
        'Sáb 10':['The Strokes','The xx','Jack Johnson','Tom Misch','Biffy Clyro','Christine and the Queens','Ezra Collective','Slowdive','The Avalanches (Live)','Balu Brigada','Florence Road','Rikas','The Royston Club','Keo','The Lathums','The North','Brigitte Calls Me Baby','Garage Flower']
      },
      dayLabels:{'Mié 7':'Miércoles 7 de julio · Opening Day','Jue 8':'Jueves 8 de julio','Vie 9':'Viernes 9 de julio','Sáb 10':'Sábado 10 de julio'},
      dayMeta:{
        'Mié 7':{weekday:'MIÉ',number:'07',sequence:'01',accent:'#a86dff',rgb:'168,109,255'},
        'Jue 8':{weekday:'JUE',number:'08',sequence:'02',accent:'#cf5cff',rgb:'207,92,255'},
        'Vie 9':{weekday:'VIE',number:'09',sequence:'03',accent:'#8b7cff',rgb:'139,124,255'},
        'Sáb 10':{weekday:'SÁB',number:'10',sequence:'04',accent:'#f064a8',rgb:'240,100,168'}
      },
      multiActs:{},aliases:{'The Avalanches (Live)':'The Avalanches'}
    }
  ];
  function canView(id,isAdmin=false) {
    const festival=entries.find(item=>item.id===id);
    return Boolean(festival && (festival.published===true || isAdmin));
  }
  function visibleEntries(isAdmin=false) { return entries.filter(item=>canView(item.id,isAdmin)); }
  function selectedId(search='',isAdmin=false) {
    const id=new URLSearchParams(search).get('festival');
    return canView(id,isAdmin) ? id : DEFAULT_ID;
  }
  function scopedKey(key,id) { return id===DEFAULT_ID ? key : `${key}:${id}`; }
  const api=Object.freeze({entries,DEFAULT_ID,selectedId,scopedKey,canView,visibleEntries,checkedAt:'2026-11-23'});
  root.FestivalfyCatalog=api;
  if (typeof module!=='undefined'&&module.exports) module.exports=api;
})(globalThis);

