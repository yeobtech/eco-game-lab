'use strict';
const $ = id => document.getElementById(id);
const charts = [
  { name:'다리 아래', cells:['S.C..','.#.F.','..W.D','.....'], limit:8 },
  { name:'갈대 굽이', cells:['S#..D','C#.F.','...W.','.##..'], limit:10 },
  { name:'물고기 여울', cells:['C...D','.F##.','S.W#.','.#...'], limit:12 }
];
const vectors={ '↑':[0,-1], '→':[1,0], '↓':[0,1], '←':[-1,0] };
const icons={C:'빈 컵.png',W:'포장지.png',F:'민물고기.png'};
const labels={S:'출발',D:'도착','#':'바위',F:'물고기',C:'컵',W:'포장지','.':'물'};
let level, route, boat, collected, timer, step, passed;
function startPosition(){
  const chart=charts[level];
  const y=chart.cells.findIndex(row=>row.includes('S'));
  boat=[chart.cells[y].indexOf('S'),y];
  collected=new Set();step=0;
}
function draw(){
  const chart=charts[level];
  $('stats').textContent=(level+1)+' / 3　'+chart.name+'　·　수거 '+collected.size+'/2';
  const description=[];
  $('board').innerHTML=chart.cells.map((row,y)=>[...row].map((symbol,x)=>{
    const here=x===boat[0]&&y===boat[1];
    const mark=collected.has(symbol)?'.':symbol;
    description.push((x+1)+'열 '+(y+1)+'행 '+(here?'보트 ': '')+labels[mark]);
    const tile=icons[mark]?'<img alt="" src="'+icons[mark]+'">':mark==='.'?'':labels[mark];
    return '<div class="cell">'+tile+'</div>';
  }).join('')).join('');
  $('boat').style.transform='translate('+boat[0]*100+'%, '+boat[1]*100+'%)';
  $('board').setAttribute('aria-label',description.join(', '));
  $('route').textContent=(route.join(' ')||'항로가 비어 있어요')+'　('+route.length+'/'+chart.limit+')';
  $('undo').disabled=!!timer || passed || !route.length;
  for(const b of $('arrows').children)b.disabled=!!timer || passed || route.length>=chart.limit;
  $('sail').disabled=!!timer || (!passed && !route.length) || (passed && level===charts.length-1);
  $('sail').textContent=passed?(level===charts.length-1?'전 구간 완료':'다음 구간'):'출항';
}
function add(symbol){
  if(timer || passed || route.length>=charts[level].limit)return;
  startPosition();route.push(symbol);draw();
}
for(const symbol of Object.keys(vectors)){
  const button=document.createElement('button');button.textContent=symbol;
  button.setAttribute('aria-label',({'↑':'위','→':'오른쪽','↓':'아래','←':'왼쪽'})[symbol]+' 한 칸 추가');
  button.onclick=()=>add(symbol);$('arrows').append(button);
}
document.addEventListener('keydown',e=>{
  const symbol={ArrowUp:'↑',ArrowRight:'→',ArrowDown:'↓',ArrowLeft:'←'}[e.key];
  if(symbol){e.preventDefault();add(symbol);}
});
$('undo').onclick=()=>{route.pop();startPosition();draw();};
function stop(message){
  clearInterval(timer);timer=null;$('message').textContent=message;draw();
}
function sailStep(){
  const chart=charts[level], [dx,dy]=vectors[route[step++]];
  const x=boat[0]+dx,y=boat[1]+dy;
  const tile=chart.cells[y]?.[x];
  if(!tile || tile==='#' || tile==='F'){
    stop(step+'번째 명령에서 '+(!tile?'강둑':labels[tile])+'에 닿았어요. 항로를 고쳐 다시 출항하세요.');return;
  }
  boat=[x,y];
  if(tile==='C'||tile==='W')collected.add(tile);
  if(step===route.length){
    passed=tile==='D' && collected.size===2;
    if(passed && level===charts.length-1)document.body.classList.add('restored');
    stop(passed?(level===2?'세 구간 정화 성공! 물고기가 다닐 길이 열렸어요.':'수거 완료! 다음 구간으로 이동하세요.'):'항로 끝 · 수거 '+collected.size+'/2. 두 물체를 모두 지나는 길을 선착장까지 연결하세요.');
  }else draw();
}
$('sail').onclick=()=>{
  if(passed){level++;resetChart();return;}
  startPosition();timer=setInterval(sailStep,330);$('message').textContent='보트가 계획한 항로를 따라갑니다.';draw();
};
function resetChart(){
  clearInterval(timer);timer=null;passed=false;route=[];startPosition();
  $('message').textContent='물고기와 바위를 피해 컵 → 포장지 또는 포장지 → 컵 순서로 수거하세요.';draw();
}
$('reset').onclick=()=>{level=0;document.body.classList.remove('restored');resetChart();};
$('reset').click();
