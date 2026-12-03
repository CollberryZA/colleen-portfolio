import {readFile,writeFile,cp,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const template=await readFile(resolve(root,'source/consolidated.html'),'utf8');
const routes={'/':'home','/about/':'about','/experience/':'experience-education','/use-cases/':'use-cases-projects','/contact/':'contact'};
for(const [path,view] of Object.entries(routes)){
 let html=template.replace('class="page-view active-view"','class="page-view"');
 html=html.replace(`id="view-${view}" class="page-view"`,`id="view-${view}" class="page-view active-view"`);
 html=html.replace('</head>',`<link rel="canonical" href="https://colleen-thomas.digiberry.io${path}"><meta property="og:url" content="https://colleen-thomas.digiberry.io${path}"></head>`);
 const out=resolve(root,'dist',path.slice(1),'index.html');await mkdir(resolve(out,'..'),{recursive:true});await writeFile(out,html);
}
await cp(resolve(root,'source/integration.js'),resolve(root,'dist/integration.js'));
console.log('Built approved five-page application with direct URLs and unchanged prototype CSS.');
