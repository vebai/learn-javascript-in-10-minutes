const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const http=require('node:http');
const {once}=require('node:events');
const root=path.join(__dirname,'..','chapter-10-fetch-state','product-explorer');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const valid=fs.readFileSync(path.join(root,'products.json'),'utf8');
const productData=JSON.parse(valid);
function element(){ const e={children:[],value:'',classes:new Set(),listeners:{},append(v){this.children.push(v);},addEventListener(n,fn){this.listeners[n]=fn;}};e.classList={add:n=>e.classes.add(n)};let text='';Object.defineProperty(e,'textContent',{get(){return text},set(v){text=v;if(v==='')e.children=[];}});return e;}
function newContext(fetchImpl){const els=Object.fromEntries(['products','status','search-form','search'].map(id=>[id,element()]));const context=vm.createContext({document:{querySelector:s=>els[s.slice(1)]??null,createElement:element},fetch:fetchImpl,console});return {els,context};}
test('HTML wiring and JSON fixture',()=>{for(const id of ['products','status','search-form','search'])assert.ok(html.includes(`id="${id}"`));assert.match(html,/<script defer src="app.js"><\/script>/);assert.equal(productData.length,3);assert.equal(productData[2].inStock,false);});
test('Product Explorer HTTP loading, searching and recovery',async t=>{
 let statusCode=200, body=valid, delay=0;
 const server=http.createServer((req,res)=>{const code=statusCode,payload=body;setTimeout(()=>{res.writeHead(req.url==='/products.json'?code:404,{'Content-Type':'application/json'});res.end(payload);},delay);});
 server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(resolve=>server.close(resolve)));
 const base=`http://127.0.0.1:${server.address().port}/`;
 const {els,context}=newContext(url=>fetch(new URL(url,base)));
 const status=()=>els.status.textContent,products=()=>els.products.children.map(x=>x.textContent);
 const search=query=>{els.search.value=query;els['search-form'].listeners.submit({preventDefault(){}});};
 const reload=()=>vm.runInContext('loadProducts()',context);
 const full=['Notebook — £5.00','Pen — £2.00','Ruler — £3.00 (out of stock)'];
 delay=50;const first=vm.runInContext(app,context);assert.equal(status(),'Loading...');await first;delay=0;
 assert.deepEqual(products(),full);assert.equal(status(),'');assert.ok(els.products.children[2].classes.has('out-of-stock'));
 search('n');assert.deepEqual(products(),full.slice(0,2));
 search('NOTE');assert.deepEqual(products(),[full[0]]);
 search('x');assert.equal(status(),'No products match your search.');assert.deepEqual(products(),[]);
 search('');assert.deepEqual(products(),full);
 statusCode=404;body='{}';await reload();assert.equal(status(),'Failed to load products: 404');assert.deepEqual(products(),full);
 search('n');assert.deepEqual(products(),full.slice(0,2));assert.equal(status(),'Failed to load products: 404');
 statusCode=200;body=valid;await reload();assert.equal(status(),'');assert.deepEqual(products(),full.slice(0,2));search('');
 body='[]';await reload();assert.equal(status(),'No products available.');assert.deepEqual(products(),[]);
 body='{}';await reload();assert.equal(status(),'Product data is not an array.');
 for(const bad of [[null],[{...productData[0],price:-1}],[{...productData[0],inStock:'true'}]]){body=JSON.stringify(bad);await reload();assert.equal(status(),'Invalid product record.');}
 body='not JSON';await reload();assert.ok(status().length>0);assert.notEqual(status(),'No products available.');
 body=valid;await reload();assert.deepEqual(products(),full);assert.equal(status(),'');
});
