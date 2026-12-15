import{a2 as s}from"./index-K3m3oDo2.js";async function c(r,t=3,a){return((await s("/buscar",{q:r.trim(),limite:t},a)).resultados??[]).filter(o=>o.grupo_id!==null)}export{c as b};
