import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(process.argv[2] || path.join(os.homedir(),'Documents','GitHub','nextwave-web-design'));
const check=process.argv.includes('--check');
const payload=path.join(here,'payload');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const fail=m=>{throw Error(m)};
const manifest=JSON.parse(fs.readFileSync(path.join(here,'original-hashes.json'),'utf8'));
const paths=Object.keys(manifest);
const marker='NEXTWAVE LEGAL VIDEO V2';
const anchor='{p.demo && <LiveStage p={p} />}';
const inserted=`{p.id === 'legal-intelligence' ? (
          <div class="legal-video-stage" style="width:100%;max-width:none">
            <video controls playsinline preload="metadata" poster="/demos/legal-intelligence/assets/preview-poster.png" width="1280" height="720" aria-label="NextWave Legal Intelligence narrated two-minute product walkthrough" style="display:block;width:100%;max-width:none;height:auto;aspect-ratio:16/9;background:#081323;border-radius:14px;border:1px solid var(--edge)">
              <source src="/demos/legal-intelligence/assets/nextwave-legal-preview.mp4?v=2" type="video/mp4" />
              <track kind="captions" srclang="en" label="English" src="/demos/legal-intelligence/assets/nextwave-legal-preview.vtt?v=2" />
              Your browser does not support embedded video.
            </video>
            <div class="run"><a class="b1" href={p.page + '#preview'}>Explore Legal Intelligence</a><a class="b2" href={p.page + '#demo'}>Try interactive demo</a><p>Two-minute narrated concept walkthrough · interactive sample workspace · fictional data only.</p></div>
          </div>
        ) : (p.demo && <LiveStage p={p} />)}
        {/* NEXTWAVE LEGAL VIDEO V2 */}`;
function safe(rel){
 const parts=rel.split('/');let f=root;
 for(const part of parts){if(!part||part==='..'||part==='.')fail('Invalid path: '+rel);f=path.join(f,part);if(fs.existsSync(f)&&fs.lstatSync(f).isSymbolicLink())fail('Unsafe symlink: '+rel)}
 return f;
}
function read(rel){const f=safe(rel);if(!fs.existsSync(f)||!fs.statSync(f).isFile())fail('File missing: '+rel);return fs.readFileSync(f)}
try{
 console.log('Existing repo: '+root);
 const pkg=JSON.parse(read('package.json'));
 if(!pkg.dependencies?.astro && !pkg.devDependencies?.astro)fail('Not an Astro project.');
 const prodRel='src/data/products.ts', prodOld=read(prodRel), prodText=prodOld.toString();
 if(!prodText.includes("id: 'legal-intelligence'"))fail('Legal Intelligence has not been installed yet.');
 const changes=[];
 const oldProductCopy=[
  ['The public walkthrough uses preset fictional screens and a video','Interactive browser simulation with fictional records, sample status changes and a narrated two-minute video'],
  ['No data entry, file uploads, live AI processing, application downloads or logins in the public demo','No real client data, file uploads, live AI processing, application downloads or logins in the public demo'],
  ['Read-only guided desktop concept with fictional data. No app access or document upload.','Interactive sample workspace, with fictional data only. No real app access, document upload or data persistence.']
 ];
 let nextProd=prodText;
 for(const [before,after] of oldProductCopy){if(nextProd.includes(after))continue;if(nextProd.split(before).length!==2)fail('Product description changed; merge the demo copy manually.');nextProd=nextProd.replace(before,after)}
 if(nextProd!==prodText)changes.push({dst:safe(prodRel),rel:prodRel,old:prodOld,next:Buffer.from(nextProd)});

 for(const rel of paths){
  const dst=safe(rel), next=fs.readFileSync(path.join(payload,rel));
  const old=fs.existsSync(dst)?read(rel):null;
  if(old?.equals(next))continue;
  // Original file hashes protect any customization made since the first update.
  if(manifest[rel]===null ? old!==null : (!old || digest(/\.(astro|html|vtt)$/.test(rel) ? Buffer.from(old.toString().replace(/\r\n/g,'\n')) : old)!==manifest[rel]))fail('A customized or missing file needs manual merging: '+rel);
  changes.push({dst,rel,old,next});
 }
 const rel='src/pages/software-development.astro', dst=safe(rel), old=read(rel), s=old.toString();
 if(!s.includes(marker)){
  if(s.split(anchor).length!==2)fail('The portfolio page structure has changed. Merge the video block manually.');
  const next=Buffer.from(s.replace(anchor,inserted).replace('Read-only desktop concept with fictional records.', 'Interactive desktop concept simulation with fictional records.'));
  changes.push({dst,rel,old,next});
 } else if(!s.includes('nextwave-legal-preview.mp4?v=2'))fail('Portfolio video marker exists but video is missing.');
 console.log('Validated '+changes.length+' changes.');
 if(check){console.log('CHECK PASSED – no files changed.');process.exit(0)}
 if(!changes.length){console.log('Already installed.');process.exit(0)}
 const backup=fs.mkdtempSync(path.join(os.tmpdir(),'nextwave-legal-video-backup-'));
 for(const c of changes)if(c.old){const f=path.join(backup,c.rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,c.old)}
 const written=[];
 try{for(const c of changes){written.push(c);fs.mkdirSync(path.dirname(c.dst),{recursive:true});fs.writeFileSync(c.dst,c.next)}}catch(e){for(const c of written.reverse())try{if(c.old)fs.writeFileSync(c.dst,c.old);else fs.unlinkSync(c.dst)}catch{};throw e}
 console.log('SUCCESS: Narrated video, accessibility captions, full-width desktop preview and interactive demo installed.');
 console.log('Backup: '+backup);
 console.log('Build, review, commit and push using GitHub Desktop. No deployment was performed.');
}catch(e){console.error('STOPPED: '+e.message);process.exitCode=1}
