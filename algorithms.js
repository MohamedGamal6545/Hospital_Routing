// Search algorithms: BFS, DFS, IDS, Greedy, A* (ported from hospital_routing.py)
const GRID0=["S..CC.G",".#.C#..",".#...#.","..CC...",".##.##.","......."].map(r=>r.split(""));
const COST={S:1,G:1,".":1,C:5};
const DIRS=[[-1,0],[1,0],[0,-1],[0,1]];
const nb=(g,[r,c])=>DIRS.map(([a,b])=>[r+a,c+b]).filter(([x,y])=>x>=0&&x<g.length&&y>=0&&y<g[0].length&&g[x][y]!=="#");
const key=p=>p[0]+","+p[1];
const cost=(g,p)=>p?p.reduce((s,[r,c])=>s+(COST[g[r][c]]??1),0):null;
const cmp=(a,b)=>{if(Array.isArray(a)){for(let i=0;i<Math.min(a.length,b.length);i++){const c=cmp(a[i],b[i]);if(c)return c}return a.length-b.length}return a-b};
const popMin=a=>{let m=0;for(let i=1;i<a.length;i++)if(cmp(a[i],a[m])<0)m=i;return a.splice(m,1)[0]};
function bfs(g,s,t){const q=[[s]],seen=new Set([key(s)]),vis=[];let i=0;while(i<q.length){const path=q[i++],cur=path[path.length-1];vis.push(cur);if(key(cur)===key(t))return[path,vis];for(const n of nb(g,cur))if(!seen.has(key(n))){seen.add(key(n));q.push([...path,n])}}return[null,vis]}
function dfs(g,s,t){const st=[[s]],seen=new Set([key(s)]),vis=[];while(st.length){const path=st.pop(),cur=path[path.length-1];vis.push(cur);if(key(cur)===key(t))return[path,vis];for(const n of nb(g,cur).reverse())if(!seen.has(key(n))){seen.add(key(n));st.push([...path,n])}}return[null,vis]}
const IDS_BUDGET=150000;
function ids(g,s,t){const vis=[];const max=g.length*g[0].length;let capped=false;
 function dls(cur,path,d,lim,ps){vis.push(cur);if(vis.length>IDS_BUDGET){capped=true;throw 0}if(key(cur)===key(t))return path;if(d>=lim)return null;
  for(const n of nb(g,cur))if(!ps.has(key(n))){ps.add(key(n));const r=dls(n,[...path,n],d+1,lim,ps);ps.delete(key(n));if(r)return r}return null}
 try{for(let l=0;l<=max;l++){const r=dls(s,[s],0,l,new Set([key(s)]));if(r)return[r,vis]}}catch(e){}
 const res=[null,vis];res.capped=capped;return res}
const hf=t=>p=>Math.abs(p[0]-t[0])+Math.abs(p[1]-t[1]);
function greedy(g,s,t){const h=hf(t),pq=[[h(s),s,[s]]],seen=new Set([key(s)]),vis=[];while(pq.length){const[,cur,path]=popMin(pq);vis.push(cur);if(key(cur)===key(t))return[path,vis];for(const n of nb(g,cur))if(!seen.has(key(n))){seen.add(key(n));pq.push([h(n),n,[...path,n]])}}return[null,vis]}
function astar(g,s,t){const h=hf(t),pq=[[h(s),0,s,[s]]],best={[key(s)]:0},vis=[];while(pq.length){const[,gc,cur,path]=popMin(pq);vis.push(cur);if(key(cur)===key(t))return[path,vis];for(const n of nb(g,cur)){const ng=gc+(COST[g[n[0]][n[1]]]??1);if(!(key(n) in best)||ng<best[key(n)]){best[key(n)]=ng;pq.push([ng+h(n),ng,n,[...path,n]])}}}return[null,vis]}
const ALGOS=[["BFS",bfs],["DFS",dfs],["IDS",ids],["Greedy",greedy],["A*",astar]];
const algoFn=n=>ALGOS.find(a=>a[0]===n)[1];
