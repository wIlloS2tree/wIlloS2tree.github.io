export function mountGraphStudy(root,lang){
const ko=lang==='ko', tr=(en,k)=>ko?k:en;
for(const box of root.querySelectorAll('.graph-lab')){
const kind=box.dataset.kind; if(!['butterfly','strong','immersion','tournament'].includes(kind))continue;
let state=0;
const opts={butterfly:[tr('Eligible arc','축약 가능 간선'),tr('Ineligible arc','축약 불가 간선')],strong:[tr('Strongly connected','강한 연결'),tr('Break a cycle','순환 끊기')],immersion:[tr('Separate paths','분리된 경로'),tr('Shared vertex','정점 공유'),tr('Shared arc','간선 공유')],tournament:[tr('Cyclic · one color','순환 · 한 색'),tr('Cyclic · two colors','순환 · 두 색'),tr('Transitive · one color','추이적 · 한 색'),tr('Select two vertices','정점 두 개 선택')]}[kind];
const controls=document.createElement('div');controls.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:12px 0';
const figure=document.createElement('div'),note=document.createElement('p');note.setAttribute('aria-live','polite');box.append(controls,figure,note);
const buttons=opts.map((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:8px 12px;border:1px solid currentColor;border-radius:7px;color:inherit;cursor:pointer';b.onclick=()=>{state=i;draw()};controls.append(b);return b});
const marker='graph-arrow-'+kind;
const node=(x,y,t,c='#7995b9')=>'<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+c+'" fill-opacity=".22" stroke="'+c+'" stroke-width="2"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="currentColor" font-size="13">'+t+'</text>';
const edge=(x,y,a,b,c='#7995b9')=>{const d=Math.hypot(a-x,b-y),dx=(a-x)/d,dy=(b-y)/d;return '<path d="M'+(x+16*dx)+' '+(y+16*dy)+' L'+(a-18*dx)+' '+(b-18*dy)+'" stroke="'+c+'" stroke-width="2" fill="none" marker-end="url(#'+marker+')"/>'};
const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="currentColor" font-size="12">'+t+'</text>';
function draw(){
buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===state));b.style.background=i===state?'#7995b933':'transparent'});
let s='',msg='';
if(kind==='butterfly'||kind==='strong'){
const a=[45,55],b=[145,55],c=[95,145], strong=kind==='strong';
s+=label(95,20,tr('Original graph','원본 그래프'))+label(270,20,tr('Result','결과'));
s+=edge(...a,...b)+edge(...b,...c);
if(!strong||state===0)s+=edge(...c,...a);
if(!strong&&state===1)s+=edge(...a,...c)+edge(...c,...b);
s+=node(...a,'A')+node(...b,'B')+node(...c,'C');
if(state===0){s+=label(180,105,'→')+node(270,85,'X','#a18bc5');if(!strong){s+='<path d="M260 100 Q240 125 260 140 M280 140 Q300 125 280 100" stroke="#7995b9" stroke-width="2" fill="none" marker-end="url(#'+marker+')"/>'+node(270,155,'C');}msg=strong?tr('A, B and C are mutually reachable; contract all three into X.','A, B, C는 서로 도달 가능하므로 X로 축약한다.'):tr('A has one outgoing arc; contract A → B into X.','A의 나가는 간선이 하나이므로 A → B를 X로 축약한다.');}
else{s+=label(270,100,tr('Not eligible','축약 불가'));msg=strong?tr('Removing C → A destroys strong connectivity of the three-vertex subgraph.','C → A를 제거하면 세 정점의 강한 연결성이 사라진다.'):tr('A has two outgoing arcs and B has two incoming arcs. The arc A → B is not butterfly-contractible.','A의 나가는 간선과 B의 들어오는 간선이 각각 두 개이므로 A → B는 축약할 수 없다.');}
}else if(kind==='immersion'){
const blue='#7995b9',green='#75ab98';const a=[35,45],b=[325,45],c=[35,145],d=[325,145],x=[135,95],y=[225,95];
if(state===0){const p=[180,45],q=[180,145];s+=edge(...a,...p,blue)+edge(...p,...b,blue)+edge(...c,...q,green)+edge(...q,...d,green)+node(...p,'P')+node(...q,'Q');}
if(state===1){s+=edge(...a,...x,blue)+edge(...x,...b,blue)+edge(...c,...x,green)+edge(...x,...d,green)+node(...x,'X');}
if(state===2){s+=edge(...a,...x,blue)+edge(...c,...x,green)+edge(...x,...y,'#c58e99')+edge(...y,...b,blue)+edge(...y,...d,green)+node(...x,'X')+node(...y,'Y');}
s+=node(...a,'A',blue)+node(...b,'B',blue)+node(...c,'C',green)+node(...d,'D',green);
msg=[tr('Two directed paths have no shared vertices or arcs.','두 유향 경로는 정점과 간선을 공유하지 않는다.'),tr('Sharing vertex X is allowed: the paths remain edge-disjoint.','정점 X를 공유해도 간선은 서로소이다.'),tr('Both paths use X → Y, so the edge-disjoint condition fails.','두 경로가 X → Y를 공유하므로 간선 서로소 조건이 성립하지 않는다.')][state];
}else{
const a=[100,45],b=[260,45],c=[180,145];s+=edge(...a,...b);if(state!==3){s+=edge(...b,...c)+(state===2?edge(...a,...c):edge(...c,...a));}s+=node(...a,'A','#7995b9')+node(...b,'B','#7995b9');if(state!==3)s+=node(...c,'C',state===1?'#c59b64':'#7995b9');
msg=[tr('A monochromatic directed triangle violates the coloring rule. Minimum colors: 2.','단색 순환 삼각형이 존재한다. 최소 색칠수: 2.'),tr('Two colors eliminate the monochromatic cyclic triangle. Minimum colors: 2.','두 색으로 단색 순환 삼각형을 제거한다. 최소 색칠수: 2.'),tr('A transitive tournament has no cyclic triangle. Minimum colors: 1.','추이적 토너먼트에는 순환 삼각형이 없다. 최소 색칠수: 1.'),tr('The selected two vertices induce a subtournament with one arc and chromatic number 1.','선택한 두 정점은 간선 하나와 색칠수 1인 부분 토너먼트를 유도한다.')][state];
}
figure.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 185" width="100%" role="img"><defs><marker id="'+marker+'" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#7995b9"/></marker></defs>'+s+'</svg>';note.textContent=msg;
}
draw();
}
}