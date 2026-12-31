import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

export async function reviewActions(batch,library=false) {
  const catalog = JSON.parse(fs.readFileSync('engine/web/actions.json'));
  const rows = library ? catalog.filter(a=>a.batch===batch) : catalog.slice(0,24).slice((batch-1)*6,batch*6);
  for(const {id,sfx} of rows){
    if(!sfx.length || sfx.some(([name,at])=>!Number.isFinite(at) || at<0 || at>=5 || !fs.existsSync('assets/sfx/'+name+'.wav')))
      throw Error('Invalid SFX cue in '+id);
  }
  const nn=String(batch).padStart(2,'0');
  const count=library?10:6;
  if (!Number.isInteger(batch) || batch<1 || rows.length!==count) throw Error('Invalid or incomplete action batch');
  const root = path.resolve('.cache',library?'library-'+nn:'action-'+batch);
  const out = path.join(root,'out');
  const ff = process.env.FFMPEG || 'ffmpeg';
  const run = (cmd,...args) => execFileSync(cmd,args,{windowsHide:true,stdio:'inherit'});
  const kit = (cmd,...args) => run(process.execPath,'kit.mjs',cmd,root,...args);
  const save = (name,data) => fs.writeFileSync(path.join(root,name),data);
  if(!fs.existsSync(root)) {
    kit('new');
    save('action-review','Generated review');
  } else if (!fs.existsSync(path.join(root,'action-review'))) throw Error('Unrelated project');
  fs.cpSync('engine/web',path.join(root,'web'),{recursive:true});
  fs.mkdirSync(out,{recursive:true});
  fs.mkdirSync(path.join(root,'voice'),{recursive:true});
  save('web/words.js','export const WT=[0], WE=[1], DUR='+count*5+';');
  const beats = rows.map(({id,sfx},i)=>({
    visual:id,t:i*5,end:i*5+5,dur:5,sfx:sfx.map(([name,offset])=>({name,offset,db:-8}))
  }));
  // Bound each effect to its own clip, even when the source WAV lasts seven seconds.
  for (const beat of beats) for (const cue of beat.sfx) {
    const length=Number((beat.dur-cue.offset).toFixed(3));
    cue.file='out/'+cue.name+'-'+length+'.wav';
    run(ff,'-loglevel','error','-y','-i','assets/sfx/'+cue.name+'.wav','-t',String(length),
      '-af','afade=t=out:st='+(length-.13)+':d=0.13',path.join(root,cue.file));
  }
  save('voice/silences.json',JSON.stringify({silences:beats}));
  save('sound.json',JSON.stringify({music:false}));
  run(ff,'-loglevel','error','-y','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',String(count*5),path.join(root,'voice/narration.wav'));
  run(process.execPath,'engine/tools/mix_audio.mjs',root);
  save('src/10_film.js',rows.map(({era,tod,weather,camera},i)=>{
    const beat = beats[i];
    const opts = JSON.stringify({era,tod,weather,visual:beat.visual,t0:beat.t,dur:5});
    return `cshot(${beat.t},${library?"BROLL.actionKit.actionCamera('"+camera+"')":"horizonHold(0,-40,{dx:140,z0:1.04,z1:1.14})"},({u,dof})=>{
      BROLL.silenceBeat({...${opts},u,dof});
    },{tr:'cut',shake:BROLL.silenceShakes(${JSON.stringify(beat.sfx)},${beat.t})});`;
  }).join('\n'));
  kit('qc');
  const report=fs.readFileSync(path.join(out,'qc_report.txt'),'utf8');
  if (!report.includes('errors=0,') || !report.includes(count+' shots')) throw Error(report);
  const dest=library?path.resolve('review','action-'+nn):out;
  fs.mkdirSync(dest,{recursive:true});
  if(library){
    fs.copyFileSync(path.join(out,'qc_report.txt'),path.join(dest,'qc_report.txt'));
    // Render in parallel directly to individual frames, avoiding a second full-film encode.
    const {spawn}=await import('node:child_process');
    await Promise.all([0,500,1000].map(start=>new Promise((resolve,reject)=>{
      const child=spawn(process.execPath,['render.mjs','frames',start+'-'+(start+499),'1','0.91'],
        {cwd:root,windowsHide:true,stdio:'inherit'});
      child.on('error',reject);
      child.on('exit',code=>code?reject(Error('Render failed '+code)):resolve());
    })));
  }else kit('render','--workers','3');
  for(const [i,row] of rows.entries()){
    const first=i*150;
    const file=path.join(dest,row.id+'.mp4');
    run(ff,'-loglevel','error','-y','-framerate','30','-start_number',String(first),'-i',path.join(root,'frames/f%04d.jpg'),
      '-ss',String(5*i),'-i',path.join(out,'mix.wav'),'-t','5','-c:v','libx264','-vf','scale='+(library?'1280:720':'1920:1080'),'-preset','veryfast','-crf','17','-pix_fmt','yuv420p',
      '-af','afade=t=out:st=4.88:d=0.12','-c:a','aac','-b:a','192k','-movflags','+faststart',file);
    const frame=String(first+Math.round(row.preview*30)).padStart(4,'0');
    fs.copyFileSync(path.join(root,'frames','f'+frame+'.jpg'),path.join(out,'scene'+i+'.jpg'));
  }
  if(library)run('python','engine/tools/action_sheet.py',root,dest,...rows.map(r=>r.id));
  else for(const width of [400,800])run(ff,'-loglevel','error','-y','-i',path.join(out,'scene%d.jpg'),'-vf',
    'scale='+width+':-2,tile=3x2','-frames:v','1','-q:v','2',path.join(out,width===400?'small.jpg':'sheet.jpg'));
  console.log('REVIEW OK',batch,report.split('\n')[1]);
}
