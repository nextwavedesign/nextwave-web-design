// Applies only the NextWave Legal Intelligence additions to an EXISTING Astro repo.
// No dependency install, Git commit, push or deployment is performed.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const target=path.resolve(process.argv[2] || path.join(os.homedir(),'Documents','GitHub','nextwave-web-design'));
const check=process.argv.includes('--check');
const payload=path.join(here,'payload');
const files={
  products:'src/data/products.ts',
  nav:'src/data/nav.ts',
  software:'src/pages/software-development.astro',
  config:'src/config.ts'
};
const updated='2026-12-30';
const marker='// NextWave Legal Intelligence update v1';
const product=String.raw`
  {
    // NextWave Legal Intelligence update v1
    id: 'legal-intelligence', name: 'NextWave Legal Intelligence', tagline: 'Legal operations, reimagined',
    status: 'demo', featured: true, published: true, reviewed: '2026-12-30',
    score: { technical: 8, business: 15, working: 4, visual: 12, commercial: 5, ux: 7, speed: 4, original: 4 },
    categories: ['Industry-specific software', 'Data analytics', 'Business automation'],
    industry: 'Elder abuse, personal injury, wrongful death and other document-intensive law firms',
    problem: 'Law offices can lose time chasing records, tracking deadlines and searching through scattered documents.',
    solution: 'NextWave Legal Intelligence is designed to connect those administrative workflows in a dedicated PC workspace, with source references and human review.',
    features: ['Executive dashboard showing illustrative active matters and exception queues', 'Medical records request tracking with overdue and missing-record indicators', 'Source-linked evidence timelines with explicit verification status', 'Case workflow tracking and staff ownership', 'Intake follow-up and approval concepts', 'Operational reporting and baseline-versus-pilot measurement'],
    technical: ['The public walkthrough uses preset fictional screens and a video', 'No data entry, file uploads, live AI processing, application downloads or logins in the public demo', 'The separate Windows desktop software is in development; capabilities require testing before production use'],
    tags: ['HTML', 'JavaScript', 'MP4 product preview'],
    shots: [
      { src: '/images/software/legal-overview.png', alt: 'Fictional executive overview with matter progression, records and workflow exceptions' },
      { src: '/images/software/legal-records.png', alt: 'Fictional medical records request tracker with outstanding requests and human-approved follow-up concepts' },
      { src: '/images/software/legal-evidence.png', alt: 'Fictional evidence timeline beside a source document and verification status' },
      { src: '/images/software/legal-reporting.png', alt: 'Illustrative reporting screen showing example baseline and pilot targets' },
    ],
    demo: { href: '/demos/legal-intelligence/', label: 'Explore Legal Intelligence demo', note: 'Read-only guided desktop concept with fictional data. No app access or document upload.' },
    page: '/software-development/legal-intelligence/',
  },
`;
function fail(msg){throw new Error(msg)}
function assertFile(rel){const f=path.join(target,rel);if(!fs.existsSync(f)||!fs.statSync(f).isFile())fail('Required website file not found: '+rel);return f}
function patchOnce(text,from,to,label){const i=text.indexOf(from);if(i<0||text.indexOf(from,i+from.length)>=0)fail('Unexpected version of '+label+'; nothing has been changed. Ask Claude to merge manually.');return text.slice(0,i)+to+text.slice(i+from.length);}
function patchRegex(text,regex,replacement,label){const matches=[...text.matchAll(regex)];if(matches.length!==1)fail('Unexpected version of '+label+'; nothing has been changed.');return text.replace(regex,replacement);}
function walk(dir,prefix=''){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name),path.join(prefix,e.name)):[path.join(prefix,e.name)]);}
function copyBuffer(b,dst){fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,b);}
function ensureSafePath(rel){let p=target;for(const part of rel.split(path.sep)){p=path.join(p,part);if(fs.existsSync(p)&&fs.lstatSync(p).isSymbolicLink())fail('Refusing to write through a symbolic link: '+rel);}}
try{
 console.log('NextWave website repository: '+target);
 const packageData=JSON.parse(fs.readFileSync(assertFile('package.json'),'utf8'));
 if(!packageData.dependencies?.astro && !packageData.devDependencies?.astro)fail('This is not the expected Astro site.');
 assertFile('src/layouts/Base.astro');assertFile('src/pages/software-development/biobridge-ai.astro');assertFile('src/components/LiveStage.astro');
 const original={},planned={};
 for(const [key,rel] of Object.entries(files)){ensureSafePath(rel);original[key]=fs.readFileSync(assertFile(rel),'utf8');planned[key]=original[key];}
 const installed=original.products.includes(marker);
 if(!installed){
  if(original.products.includes("id: 'legal-intelligence'"))fail('A separate legal-intelligence product entry already exists. Manual review required.');
  planned.products=patchOnce(original.products,'const ALL: Product[] = [','const ALL: Product[] = ['+product,'products.ts product list');
  const navAnchor="['BioBridge AI research software demo', '/software-development/biobridge-ai/']";
  if(original.nav.includes('/software-development/legal-intelligence/'))fail('A separate Legal Intelligence navigation link exists. Manual review required.');
  planned.nav=patchOnce(original.nav,navAnchor,navAnchor+", ['NextWave Legal Intelligence', '/software-development/legal-intelligence/']",'Software menu');
  const footerAnchor="['AI workforce management software', '/software-development/ai-headquarters/']";
  planned.nav=patchOnce(planned.nav,footerAnchor,footerAnchor+", ['Legal operations software', '/software-development/legal-intelligence/']",'Software footer');
  let s=original.software;
  s=patchOnce(s,'<h2>{p.name}: from messy laboratory data to a traceable report</h2>','<h2>{p.id === \'biobridge-ai\' ? p.name + ": from messy laboratory data to a traceable report" : p.name + ": " + p.tagline}</h2>','software flagship heading');
  s=patchOnce(s,'<p>{p.industry}, including Organ-on-a-Chip and drug discovery teams.</p>','<p>{p.industry}{p.id === "biobridge-ai" ? ", including Organ-on-a-Chip and drug discovery teams." : "."}</p>','software flagship audience');
  const oldNote='<p class="fine" style="margin-top:2rem;max-width:80ch">Early build with synthetic data. Work is saved in your own browser only, with no accounts or shared storage. It has not been validated for regulated, GxP or clinical work, and makes no FDA, SOC 2, ISO or 21 CFR Part 11 claim.</p>';
  const newNote='<p class="fine" style="margin-top:2rem;max-width:80ch">{p.id === "biobridge-ai" ? "Early build with synthetic data. Work is saved in your own browser only, with no accounts or shared storage. It has not been validated for regulated, GxP or clinical work, and makes no FDA, SOC 2, ISO or 21 CFR Part 11 claim." : "Read-only desktop concept with fictional records. The separate Windows application is in development. No live software access, file upload, certification or tested operational savings are claimed."}</p>';
  s=patchOnce(s,oldNote,newNote,'software flagship disclaimer');
  s=patchOnce(s,'<a class="b2" href={p.page}>Explore BioBridge AI</a> <a class="b2" href="/biotechnology-software-development/">Biotechnology software development</a>','<a class="b2" href={p.page}>Explore {p.name}</a> {p.id === "biobridge-ai" && <a class="b2" href="/biotechnology-software-development/">Biotechnology software development</a>}','software flagship links');
  planned.software=s;
  if(original.config.includes("'/software-development/legal-intelligence/'"))fail('Existing legal-intelligence config entry requires manual review.');
  planned.config=patchRegex(original.config,/('\/software-development\/':\s*)'\d{4}-\d{2}-\d{2}'(,)/g,(_,lead,comma)=>lead+"'"+updated+"'"+comma+"\n  '/software-development/legal-intelligence/': '"+updated+"',",'software update date');
 }else{
  // Never silently repair a partially applied integration.
  for(const [key,needle] of [['nav','/software-development/legal-intelligence/'],['software','Explore {p.name}'],['config',"'/software-development/legal-intelligence/'"]]){
   if(!original[key].includes(needle))fail('Partial prior update found. Check the existing '+files[key]+' manually.');
  }
  console.log('Product integration already present; checking new page/assets only.');
 }
 const copies=walk(payload).map(rel=>{
   ensureSafePath(rel);
   const src=path.join(payload,rel),dst=path.join(target,rel),bytes=fs.readFileSync(src);
   if(fs.existsSync(dst)&&(!fs.statSync(dst).isFile()||!fs.readFileSync(dst).equals(bytes)))fail('A different file already exists: '+rel+'. Nothing has been changed.');
   return {rel,dst,bytes,exists:fs.existsSync(dst)};
 });
 const changes=Object.keys(files).filter(k=>original[k]!==planned[k]);
 console.log('Validated '+copies.length+' new-page/media files and '+changes.length+' existing source edits.');
 if(check){console.log('CHECK PASSED. No files written.');process.exit(0)}
 if(!changes.length && copies.every(c=>c.exists)){console.log('Already installed; no changes needed.');process.exit(0)}
 const backup=fs.mkdtempSync(path.join(os.tmpdir(),'nextwave-legal-backup-'));
 for(const k of changes)copyBuffer(Buffer.from(original[k]),path.join(backup,files[k]));
 const written=[],changed=[];
 try{
  for(const c of copies)if(!c.exists){copyBuffer(c.bytes,c.dst);written.push(c.dst)}
  for(const k of changes){changed.push(k);fs.writeFileSync(path.join(target,files[k]),planned[k])}
 }catch(e){
  for(const k of changed)try{fs.writeFileSync(path.join(target,files[k]),original[k])}catch{}
  for(const dst of written)try{fs.unlinkSync(dst)}catch{}
  throw e;
 }
 console.log('SUCCESS: legal-intelligence page, demo, images, software listing and menu merged.');
 console.log('Backup of edited source files: '+backup);
 console.log('Review in GitHub Desktop. Run npm run build in the repo, then commit and push using your existing website workflow.');
 console.log('New page: /software-development/legal-intelligence/');
 console.log('Public demo: /demos/legal-intelligence/');
 console.log('No publish action has been performed.');
}catch(e){console.error('STOPPED: '+e.message);process.exitCode=1}
