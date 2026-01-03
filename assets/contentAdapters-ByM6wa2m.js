import{c as o}from"./index-Dgvj4z8N.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n=o("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);function e(r){return{id:r.id,title:r.title,posterUrl:r.poster_url??"",year:r.year??void 0,rating:r.rating?Number(r.rating):void 0,type:r.type}}function a(r){return r.type!=="movie"&&r.type!=="series"?null:{id:r.id,title:r.title,description:r.description??"",backdropUrl:r.backdrop_url??r.poster_url??"",type:r.type,year:r.year??void 0,rating:r.rating?Number(r.rating):void 0}}export{n as C,e as a,a as t};
