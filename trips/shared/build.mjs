import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

function esc(x){return String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}

function a(href,text,aria){if(!/^(https?:\/\/|#|\/(?!\/))/.test(href))throw Error("Unsupported link: "+href);return `<a href="${esc(href)}"${/^https?:\/\//i.test(href)?' target="_blank" rel="noopener noreferrer"':""}${aria?` aria-label="${esc(aria)}"`:""}>${esc(text)}</a>`}

function render(d,t){const p=d.page,im=p.image;
const hero=`<section class="hero wrap" aria-labelledby="title"><div class="intro"><p class="eyebrow">${esc(p.eyebrow)}</p><h1 id="title">${p.heading}</h1><p class="dek">${esc(p.dek)}</p><a class="primary" href="#itinerary">${esc(p.cta)}</a></div><figure><img src="${esc(im.src)}" alt="${esc(im.alt)}" width="${esc(im.width)}" height="${esc(im.height)}" fetchpriority="high"><figcaption>${esc(im.caption)}</figcaption></figure></section>`;
const tabs=d.plans.length>1?`<div class="tabs" role="tablist" aria-label="Itinerary options">${d.plans.map((p,i)=>`<button type="button" role="tab" id="tab-${esc(p.id)}" aria-selected="${i===0}" aria-controls="plan-${esc(p.id)}"${i?' tabindex="-1"':""}>${esc(p.label)} <small>${esc(p.subtitle)}</small></button>`).join("")}</div>`:"";
const panels=d.plans.map((p,i)=>`<div id="plan-${esc(p.id)}"${d.plans.length>1?` role="tabpanel" aria-labelledby="tab-${esc(p.id)}" tabindex="0"${i?" hidden":""}`:""}><p class="plan-note">${esc(p.note)}</p>${p.days.some(day=>day[2].some(x=>x[4]))?`<p class="extra-key"><span aria-hidden="true"></span> ${esc(p.extraLabel||"Extra experiences with this plan")}</p>`:""}<div class="days">${p.days.map(([day,date,entries])=>`<article class="day"><header><h3>${esc(day)}</h3><span>${esc(date)}</span></header><ol class="timeline">${entries.map(([time,title,href,detail,extra])=>`<li${extra?' class="extra-experience"':""}><span class="time">${esc(time)}</span><div>${href?a(href,title):esc(title)}${detail?`<small>${esc(detail)}</small>`:""}${extra?'<span class="visually-hidden"> (Exclusive to this plan)</span>':""}</div></li>`).join("")}</ol></article>`).join("")}</div></div>`).join("");
const places=d.places.map(([id,name,description,destination,official])=>`<article id="${esc(id)}" class="card"><h3>${esc(name)}</h3><p>${esc(description)}</p><div class="links">${a("https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(destination),"Directions","Directions to "+name)}${official?" "+a(official,"Official site","Official website for "+name):""}</div></article>`).join("");
const stores=(d.shopping||[]).map(([name,detail,audience])=>`<li><div class="store-heading"><strong>${esc(name)}</strong><span class="store-audience">${esc(audience)}</span></div><small>${esc(detail)}</small></li>`).join("");
const shopping=p.shopping?p.shopping.replace(/(<ul id="shopping-list"[^>]*>)<\/ul>/,(_,start)=>start+stores+"</ul>"):"";
const slots={...p,title:esc(p.title),description:esc(p.description),brand:esc(p.brand),itineraryEyebrow:esc(p.itineraryEyebrow),itineraryLede:esc(p.itineraryLede),hero,plans:tabs+panels,places,shopping,shoppingNav:p.shopping?'<a href="#shopping">Shopping</a>':""};
return t.replace(/\{\{(\w+)\}\}/g,(_,key)=>{if(!Object.hasOwn(slots,key))throw Error("Unknown template slot "+key);return slots[key]??""})}

function validate(d,html){const errors=[],ok=(v,m)=>{if(!v)errors.push(m)};
ok(d.places.length>0&&(d.places.length%12===0||typeof d.layoutException==="string"&&d.layoutException.trim()),"Unbalanced place grid; use 12 meaningful cards or explain layoutException");
ok((d.shopping||[]).length%2===0,"Shopping count must be even");
ok(!d.shopping?.length||d.page.shopping?.includes('id="shopping-list"'),"Shopping data requires shopping-list");
for(const [name,,label] of d.shopping||[])ok(["For him","For her","For both"].includes(label),"Invalid shopping label "+name);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);ok(ids.length===new Set(ids).size,"Duplicate IDs");
for(const m of html.matchAll(/<a\b[^>]*>/gi)){const tag=m[0],href=tag.match(/\bhref="([^"]*)"/)?.[1];if(!href)continue;if(href.startsWith("#"))ok(ids.includes(href.slice(1)),"Broken anchor "+href);if(/^https?:\/\//i.test(href))ok(tag.includes('target="_blank"')&&/\brel="[^"]*\bnoopener\b[^"]*"/.test(tag)&&/\brel="[^"]*\bnoreferrer\b[^"]*"/.test(tag),"External link missing new-tab protection "+href);else ok(!tag.includes('target="_blank"'),"Internal link opens new tab "+href)}
ok(d.plans.length>0,"At least one itinerary required");
for(const p of d.plans){ok(p.days.length>0,"Empty plan "+p.id);for(const [day,,entries] of p.days){ok(entries.length>0,"Empty day "+day);for(const [,title,,,extra] of entries)if(extra){ok(d.plans.length>1,"Exclusive activity needs alternatives");ok(!d.plans.filter(q=>q.id!==p.id).some(q=>q.days.some(y=>y[2].some(z=>z[1]===title))),"Shared activity highlighted "+title)}}}
for(const r of d.reservations||[]){const place=d.places.find(p=>p[0]===r.place),word=r.status==="booked"?/\bbooked\b|\bconfirmed\b/i:/\bprovisional\b|\bto confirm\b|\bplanned\b/i;ok(["booked","provisional"].includes(r.status),"Invalid reservation status");ok(place&&word.test(place[2]),"Reservation card mismatch "+r.place);for(const id of r.plans){const p=d.plans.find(q=>q.id===id);ok(p&&p.days.some(day=>day[2].some(x=>x[2]==="#"+r.place&&x[0]===r.time&&word.test(x[3]||""))),"Reservation time/status mismatch "+r.place+" "+id)}}
if(errors.length)throw Error(errors.join("\n"))}

const root=dirname(dirname(fileURLToPath(import.meta.url)));
const template=readFileSync(join(root,'shared','template.html'),'utf8');
const args=process.argv.slice(2),check=args.includes('--check'),slugs=args.filter(x=>x!=='--check');
const trips=readdirSync(root,{withFileTypes:true}).filter(x=>x.isDirectory()&&x.name!=='shared'&&(existsSync(join(root,x.name,'index.html'))||existsSync(join(root,x.name,'trip.json')))).map(x=>x.name);
for(const slug of slugs.length?slugs:trips){
 if(!/^[a-z0-9-]+$/.test(slug))throw Error('Invalid slug '+slug);
 const folder=join(root,slug),d=JSON.parse(readFileSync(join(folder,'trip.json'),'utf8')),out=join(folder,'index.html'),html=render(d,template);validate(d,html);
 if(d.page.image.src.startsWith('/trips/')&&!existsSync(join(root,d.page.image.src.slice(7))))throw Error('Missing cover image '+d.page.image.src);
 if(check){if(!existsSync(out)||readFileSync(out,'utf8')!==html)throw Error('Stale generated page: '+slug+'; regenerate it');}else writeFileSync(out,html);
 console.log('Validated '+slug+' ('+d.places.length+' places, '+(d.shopping||[]).length+' shopping entries)');
}
