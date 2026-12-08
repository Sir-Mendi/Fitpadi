const lines={
 bowl:'<path d="M3 12h18a9 9 0 0 1-18 0Zm3 8h12M8 8c0-2 2-2 2-4m3 4c0-2 2-2 2-4"/>',
 portion:'<path d="M4 8h16l-1 12H5L4 8Zm3 0a5 5 0 0 1 10 0m-5 3v3m-3 0h6"/>',
 plate:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
 chart:'<path d="M4 4v16h16M8 16v-4m5 4V8m5 8V5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
 history:'<path d="M3 12a9 9 0 1 1 3 7M3 5v7h7m2-5v5l3 2"/>',
 book:'<path d="M4 18V5a2 2 0 0 1 2-2h13v16H6a2 2 0 1 0 0 4h13M8 7h7m-7 4h7"/>',
 flame:'<path d="M13 2c1 5-2 6-2 9-2-1-2-2-3-3-5 4-5 13 4 14 7 0 10-8 6-13-.5 2-1 3-2 3 0-4-1-7-3-10Z"/>'
};
export function addIcons(root=document){
 for(const element of root.querySelectorAll('[data-icon]')){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.classList.add('fit-icon');
  svg.innerHTML=lines[element.dataset.icon]??lines.plate;
  element.prepend(svg);
 }
}
