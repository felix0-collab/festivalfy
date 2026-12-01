/* Festivalfy: historias de Mi line-up, generadas en el dispositivo. */
(function () {
  'use strict';
  const W=540, H=960, LEFT=32, RIGHT=508;
  const themes={
    original:{bg:'#0a0710',ink:'#f3edff',accent:'#d36df0',muted:'#b2a1c0'},
    lima:{bg:'#0d0c0a',ink:'#f0ede5',accent:'#d4f15a',muted:'#99928c'},
    azafran:{bg:'#08181a',ink:'#edf0e9',accent:'#f2b233',muted:'#91a3a1'},
    ciruela:{bg:'#160d13',ink:'#f4ece9',accent:'#ffb26b',muted:'#ba9da9'},
    constructivista:{bg:'#efe8d8',ink:'#141210',accent:'#d9583f',muted:'#141210'}
  };
  const body='Archivo, Arial, sans-serif', mono='"DM Mono", monospace';
  const label=(day, festival) => {
    const long=festival.dayLabels?.[day] || day;
    return String(long).toUpperCase().replace(/\s+DE\s+/g,' ');
  };
  function pagesFor(groups) {
    const total=groups.reduce((n,g)=>n+g[1].length,0);
    if(total<=35) return [groups];
    return groups.flatMap(([day,names])=>{
      const out=[]; for(let i=0;i<names.length;i+=35) out.push([[day,names.slice(i,i+35)]]);
      return out;
    });
  }
  function rounded(ctx,x,y,w,h,r,fill) {
    ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  }
  function text(ctx,value,x,y,size,color,weight=800,family=body,maxWidth) {
    ctx.font=`${weight} ${size}px ${family}`;ctx.fillStyle=color;
    if(maxWidth) ctx.fillText(String(value),x,y,maxWidth); else ctx.fillText(String(value),x,y);
  }
  function line(ctx,x1,y1,x2,y2,color) {
    ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function draw(groups,festival,theme,index,count) {
    const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
    const ctx=canvas.getContext('2d'); if(!ctx) throw Error('Este navegador no puede generar imágenes.');
    ctx.scale(2,2);
    const t=themes[theme]||themes.original;
    ctx.fillStyle=t.bg;ctx.fillRect(0,0,W,H);
    if(theme==='original') {
      const bg=ctx.createLinearGradient(0,0,540,960);bg.addColorStop(0,'#1b0c23');bg.addColorStop(.52,'#08070c');bg.addColorStop(1,'#35112e');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    } else if(theme==='azafran') {
      ctx.fillStyle=t.accent;ctx.beginPath();ctx.arc(480,60,230,0,Math.PI*2);ctx.fill();
      [155,210].forEach(r=>{ctx.strokeStyle=t.bg;ctx.beginPath();ctx.arc(480,60,r,0,Math.PI*2);ctx.stroke()});
      ctx.fillStyle='#ff6b4a';ctx.beginPath();ctx.arc(-15,1005,115,0,Math.PI*2);ctx.fill();
    } else if(theme==='constructivista') {
      ctx.fillStyle=t.accent;ctx.beginPath();ctx.arc(510,40,140,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=t.ink;ctx.beginPath();ctx.arc(470,199,50,Math.PI,0);ctx.fill();
      ctx.fillRect(0,916,540,44);
    } else if(theme==='lima') {
      ctx.fillStyle=t.accent;ctx.beginPath();ctx.arc(520,948,100,0,Math.PI*2);ctx.fill();
    } else if(theme==='ciruela') {
      rounded(ctx,36,95,468,777,27,'#2c1a28');
      ctx.fillStyle=t.accent;ctx.beginPath();ctx.roundRect(36,95,468,172,[27,27,0,0]);ctx.fill();
      ctx.fillStyle=t.bg;ctx.beginPath();ctx.arc(36,267,14,0,Math.PI*2);ctx.arc(504,267,14,0,Math.PI*2);ctx.fill();
    }
    const ticket=theme==='ciruela', compact=theme==='lima';
    const x=ticket?64:LEFT, end=ticket?476:RIGHT;
    const total=groups.reduce((n,g)=>n+g[1].length,0);
    const headerColor=ticket?'#2a110b':t.accent;
    const titleColor=ticket?'#2a110b':t.ink;
    const titles=Array.isArray(festival.posterTitle)?festival.posterTitle:[`Mi ${festival.name}`];
    text(ctx,compact?titles.join(' '):'FESTIVALFY · MI LINE-UP',x,ticket?129:106,11,headerColor,700,mono,compact?300:end-x);
    ctx.textAlign='right';text(ctx,festival.posterDates||'',end,ticket?129:106,11,headerColor,700,mono,160);ctx.textAlign='left';
    if(!compact) titles.slice(0,2).forEach((value,i)=>text(ctx,value,x,(ticket?177:168)+i*(ticket?42:50),ticket?40:48,titleColor,900,body,end-x));
    if(ticket) text(ctx,festival.posterDates||'',x,245,11,titleColor,500,mono,end-x);
    else if(!compact && theme==='original') rounded(ctx,x,237,124,27,14,'#351c42');
    if(theme==='original') text(ctx,`${total} ${total===1?'ARTISTA':'ARTISTAS'}`,x+12,255,11,'#e5b7f9',900,body);
    const top=ticket?288:compact?143:theme==='constructivista'?235:285;
    const bottom=ticket?790:theme==='constructivista'?886:870;
    const columns=total<=6?1:2, colGap=22, colWidth=(end-x-colGap*(columns-1))/columns;
    const headerHeight=25;
    const rows=groups.reduce((n,g)=>n+Math.ceil(g[1].length/columns),0);
    const preferredFont=total<=6?28:total<=14?23:total<=24?20:17;
    const font=Math.min(preferredFont,(bottom-top-groups.length*headerHeight)/(rows*1.35));
    const rowHeight=font*1.35;
    const weights=groups.map(([,names])=>headerHeight+Math.ceil(names.length/columns)*rowHeight);
    const spare=Math.max(0,bottom-top-weights.reduce((a,b)=>a+b,0));
    let y=top;
    const accents=['#8dd6ff','#ff8fc9','#ffd165','#9ee8b5','#d7a0f4'];
    groups.forEach(([day,names],groupIndex)=>{
      const accent=theme==='original'?accents[groupIndex%accents.length]:t.accent;
      if(theme==='lima') rounded(ctx,x,y-13,Math.min(170,ctx.measureText(label(day,festival)).width+34),21,11,t.accent);
      text(ctx,label(day,festival),x+(theme==='lima'?9:0),y+2,11,theme==='lima'?t.bg:accent,700,mono,end-x);
      if(theme==='original'||theme==='ciruela'||theme==='constructivista'||theme==='azafran') line(ctx,x+110,y-2,end,y-2,theme==='constructivista'?'#777064':'rgba(170,170,170,.28)');
      y+=headerHeight;
      names.forEach((name,i)=>{
        const col=i%columns,row=Math.floor(i/columns), cx=x+col*(colWidth+colGap), cy=y+row*rowHeight;
        let display=String(name);
        if(theme==='lima'||theme==='constructivista') display=display.toUpperCase();
        if(theme==='original') {text(ctx,'•',cx,cy,font,accent,800,body);text(ctx,display,cx+12,cy,font,t.ink,800,body,colWidth-12);}
        else text(ctx,display,cx,cy,font,theme==='lima'?[t.ink,t.accent,t.ink,'#ff7a59'][i%4]:t.ink,900,body,colWidth);
      });
      y+=Math.ceil(names.length/columns)*rowHeight + spare*(weights[groupIndex]/weights.reduce((a,b)=>a+b,0));
    });
    const footerY=ticket?849:theme==='constructivista'?943:923;
    if(ticket){for(let i=0;i<100;i+=3){ctx.fillStyle=t.ink;ctx.fillRect(x+i*2,810,(i%3)+1,40)}}
    text(ctx,`${total} ${total===1?'ARTISTA':'ARTISTAS'}${count>1?` · ${index+1}/${count}`:''}`,x,footerY,11,theme==='constructivista'?'#efe8d8':t.muted,700,mono,250);
    ctx.textAlign='right';text(ctx,'FESTIVALFY',end,footerY,11,theme==='constructivista'?'#efe8d8':t.muted,700,mono);ctx.textAlign='left';
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('No se pudo crear el PNG.')),'image/png'));
  }
  async function create(groups,festival,theme) {
    if(!groups.length) throw Error('Guarda algún artista antes de crear la imagen.');
    if(document.fonts?.ready) await document.fonts.ready;
    const pages=pagesFor(groups), result=[];
    for(let i=0;i<pages.length;i++) result.push(await draw(pages[i],festival,theme,i,pages.length));
    return result;
  }
  window.FestivalfyLineupPoster={create,pagesFor};
})();
