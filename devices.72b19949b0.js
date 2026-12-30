function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
var _phoneUid = 0;

function iPhoneFrame(screenName, opts) {
  opts = opts || {};
  var uid = 'p' + (++_phoneUid);
  var W = 468, H = 924, SX = 14, SY = 14;
  var SW = W - SX * 2, SH = H - SY * 2; /* 440 x 896 */
  var screen = '<img data-phone-screen alt="" width="440" height="896" fetchpriority="'+(opts.lazy?'low':'auto')+'" src="'+root+screenName+'.svg" style="position:absolute;left:2.99145%;top:1.51515%;width:94.0171%;height:96.9697%;border-radius:12.955% / 6.362%;box-shadow:none;display:block">';
  var out = '<figure class="iphone ' + (opts.cls || '') + '" role="img" aria-label="' + esc(opts.alt || 'iPhone prototype screen') + '">';
  out += '<div style="position:relative;width:100%;aspect-ratio:468/924"><svg style="display:block" viewBox="0 0 ' + W + ' ' + H + '">';
  out += `<defs><linearGradient id="metal-${uid}" x1="0" y1="0" x2=".93" y2="1">
    <stop stop-color="#42403e"/><stop offset=".065" stop-color="#f8f6ef"/><stop offset=".14" stop-color="#85827d"/><stop offset=".36" stop-color="#dad7d1"/><stop offset=".58" stop-color="#585754"/><stop offset=".9" stop-color="#e4e3df"/><stop offset="1" stop-color="#6d6b68"/></linearGradient></defs>
    <rect width="468" height="924" rx="72" fill="url(#metal-${uid})" stroke="#4a4948"/>
    <rect x="4" y="4" width="460" height="916" rx="68" fill="#030303" stroke="#181819" stroke-width="2"/>
    <path d="M1 106h4m458 0h4M1 820h4m458 0h4" stroke="#595957" stroke-width="5"/>`;
  out += '</svg>'+screen+'<svg aria-hidden="true" viewBox="0 0 468 924" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">';
  out += '<clipPath id="clip-' + uid + '"><rect width="440" height="896" rx="57"/></clipPath>';
  out += '<g opacity="0" clip-path="url(#clip-' + uid + ')" transform="translate(' + SX + ' ' + SY + ')"></g>';
  out += '<g transform="translate(' + (W / 2 - 60) + ' ' + (SY + 14) + ')"><rect x="0" y="0" width="120" height="34" rx="17" ry="17" fill="#000"/><circle cx="103" cy="17" r="8" fill="#0f1016"/><circle cx="103" cy="17" r="4" fill="#202335"/></g>';
  out += '<rect x="-1" y="190" width="3" height="56" rx="1.5" fill="#1a1a1c"/>';
  out += '<rect x="-1" y="270" width="3" height="92" rx="1.5" fill="#1a1a1c"/>';
  out += '<rect x="-1" y="380" width="3" height="92" rx="1.5" fill="#1a1a1c"/>';
  out += '<rect x="' + (W - 2) + '" y="280" width="3" height="120" rx="1.5" fill="#1a1a1c"/>';
  out += '</svg></div>';
  if (opts.caption) out += '<figcaption class="iphone-caption">' + esc(opts.caption) + '</figcaption>';
  return out + '</figure>';
}

function handset(content,kind,small=false){
 return `<div class="handset ${small?'studyDevice':'demoDevice'}" data-app="${kind}">
 <div class="glass"><div class="systemBar" aria-hidden="true"><span>9:41</span><i></i><svg viewBox="0 0 71 15" fill="currentColor">
 <path d="M1 10h3v4H1zm5-3h3v7H6zm5-3h3v10h-3zm5-3h3v13h-3zM24 5Q33-3 42 5l-2 2Q33 1 26 7zm3 4Q33 3 39 9l-2 2q-4-4-8 0zm4 3q2-2 4 0l-2 2z"/>
 <rect x="47" y="2" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".6"/><rect x="49" y="4" width="17" height="7" rx="1.5"/><path d="M69 5q4 2.5 0 5z"/></svg></div><div class="deviceScroll">${content}</div><div class="handle" aria-hidden="true"></div></div></div>`
}

// Screen artwork loads independently of the animated overlay.
document.addEventListener('load',event=>{
 const image=event.target
 if(image.matches?.('img[data-phone-screen]')){
   image.nextElementSibling?.querySelector('g[clip-path]')?.setAttribute('opacity','1')
 }
},true)
