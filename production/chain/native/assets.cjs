// Run in the desired assets directory. Only stills and a typeface are shared.
const fs=require('node:fs'),sharp=require('sharp');
const path=__dirname+'/../';
(async()=>{
 let i=0;
 for(const r of JSON.parse(fs.readFileSync(path+'roster.json'))){
   await sharp(path+'portraits/'+r.slug+'.webp').flatten({background:'white'}).png().toFile(++i+'.png');
 }
 await sharp(fs.readFileSync(path+'K.svg')).resize(768,768,{fit:'fill'}).flatten({background:'white'}).png().toFile('29.png');
 fs.copyFileSync(process.env.HOME+'/Library/Fonts/DepartureMono-Regular.otf','mono.otf');
})();
