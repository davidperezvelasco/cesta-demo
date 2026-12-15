import{a2 as s}from"./index-DO8neDab.js";async function c(r,t=3,a){return((await s("/buscar",{q:r.trim(),limite:t},a)).resultados??[]).filter(o=>o.grupo_id!==null)}export{c as b};
