// Robô de alcançabilidade: roda dentro da página (window.__game). Uso: window.__botRun(listaDeIndices, assist)
window.__botRun=function(list,assist){
  const g=window.__game,pl=g.player,res=[];
  g.opt.assist=!!assist;g.state='paused';
  const nearBox=(s,x,z)=>Math.hypot(Math.max(s.min.x-x,0,x-s.max.x),Math.max(s.min.z-z,0,z-s.max.z));
  for(const idx of list){
    g.loadLevel(idx);const L=g.level;g.rig.yaw=0;
    L.enemies.forEach(e=>{e.alive=false;});L.solids.forEach(s=>{if(s.kind==='tree')s.alive=false;});
    const isl=L.solids.filter(s=>s.kind==='island'&&!s.secret);
    let plats=L.solids.filter(s=>s.alive&&!s.secret&&(s.kind==='island'||s.kind==='mover'||s.kind==='crumble'||(s.kind==='static'&&s.camBlock)));
    // remove star woods (laterais a uma ilha)
    plats=plats.filter(s=>{if(s.kind!=='static')return true;const cz=(s.min.z+s.max.z)/2,cx=(s.min.x+s.max.x)/2;
      return !isl.some(i=>cz>i.min.z&&cz<i.max.z&&(cx<i.min.x||cx>i.max.x));});
    const zc=s=>{const m=L.movers.find(m=>m.solid===s);return m?m.base.z:(s.min.z+s.max.z)/2;};
    plats.sort((a,b)=>zc(b)-zc(a));
    const fails=[];let T=0;
    const run=(from,to,maxT)=>{
      const h=1/120;let t=0;
      while(t<maxT){
        const tx=(to.min.x+to.max.x)/2,tz=(to.min.z+to.max.z)/2,dx=tx-pl.pos.x,dz=tz-pl.pos.z,dl=Math.hypot(dx,dz)||1;
        let mx=dx/dl,mz=dz/dl,jump=false;
        if(pl.grounded){
          const px=pl.pos.x+mx*1.1,pz=pl.pos.z+mz*1.1,gt=L.groundTop(px,pz,pl.pos.y+.3);
          const edge=gt===-Infinity||gt<pl.pos.y-.6,step=gt>pl.pos.y+.35;
          if(pl.standing!==to){
            if(edge){ if(to.kind==='mover'&&nearBox(to,pl.pos.x,pl.pos.z)>6.5){mx=mz=0;} else jump=true; }
            else if(step)jump=true;
          }
        }else if(pl.vel.y<-1&&pl.jumpsUsed<2&&pl.pos.y<to.max.y+.2&&nearBox(to,pl.pos.x,pl.pos.z)>.2)jump=true;
        L.step(h,pl);
        const nb=nearBox(to,pl.pos.x,pl.pos.z),mag=(mx||mz)?(pl.grounded?1:Math.min(1,Math.max(.25,nb/3.5+.2))):0;
        pl.step(h,{x:mx,y:-mz,m:mag,run:nb>5.5,jumpHit:jump,jumpHeld:true,poundHit:false,specialHit:false,crouch:false},L,true);
        t+=h;
        if(pl.grounded&&pl.standing===to){T+=t;return true;}
        if(pl.pos.y<L.killY)return false;
      }
      return false;
    };
    // spawn
    pl.respawn(L.spawn);pl.invuln=0;
    let ok=run(null,plats[0],6)||true;
    for(let i=0;i<plats.length-1;i++){
      const a=plats[i],b=plats[i+1];let done=false;
      for(let k=0;k<5&&!done;k++){
        pl.respawn(new THREE.Vector3((a.min.x+a.max.x)/2,a.max.y+.02,(a.min.z+a.max.z)/2));pl.invuln=0;
        L.time+=0.37*k+0.11;L.placeAll();pl.step(1/120,{x:0,y:0,m:0,run:false,jumpHit:false,jumpHeld:false,poundHit:false,specialHit:false,crouch:false},L,true);
        done=run(a,b,14);
      }
      if(!done)fails.push({i,from:[a.kind,+((a.min.x+a.max.x)/2).toFixed(1),+((a.min.z+a.max.z)/2).toFixed(1),+a.max.y.toFixed(1)],to:[b.kind,+((b.min.x+b.max.x)/2).toFixed(1),+((b.min.z+b.max.z)/2).toFixed(1),+b.max.y.toFixed(1)]});
    }
    res.push({lvl:idx+1,platforms:plats.length,fails,time:+T.toFixed(1)});
  }
  return res;
};
