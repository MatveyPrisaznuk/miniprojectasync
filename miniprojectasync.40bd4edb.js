var t,e="u">typeof globalThis?globalThis:"u">typeof self?self:"u">typeof window?window:"u">typeof global?global:{},i={},n=0/0,o=/^\s+|\s+$/g,a=/^[-+]0x[0-9a-f]+$/i,r=/^0b[01]+$/i,s=/^0o[0-7]+$/i,c=parseInt,l="object"==typeof e&&e&&e.Object===Object&&e,u="object"==typeof self&&self&&self.Object===Object&&self,f=l||u||Function("return this")(),p=Object.prototype.toString,m=Math.max,d=Math.min,v=function(){return f.Date.now()};function y(t){var e=typeof t;return!!t&&("object"==e||"function"==e)}function b(t){if("number"==typeof t)return t;if("symbol"==typeof(e=t)||e&&"object"==typeof e&&"[object Symbol]"==p.call(e))return n;if(y(t)){var e,i="function"==typeof t.valueOf?t.valueOf():t;t=y(i)?i+"":i}if("string"!=typeof t)return 0===t?t:+t;t=t.replace(o,"");var l=r.test(t);return l||s.test(t)?c(t.slice(2),l?2:8):a.test(t)?n:+t}i=function(t,e,i){var n,o,a,r,s,c,l=0,u=!1,f=!1,p=!0;if("function"!=typeof t)throw TypeError("Expected a function");function g(e){var i=n,a=o;return n=o=void 0,l=e,r=t.apply(a,i)}function h(t){var i=t-c,n=t-l;return void 0===c||i>=e||i<0||f&&n>=a}function j(){var t,i,n,o=v();if(h(o))return $(o);s=setTimeout(j,(t=o-c,i=o-l,n=e-t,f?d(n,a-i):n))}function $(t){return(s=void 0,p&&n)?g(t):(n=o=void 0,r)}function w(){var t,i=v(),a=h(i);if(n=arguments,o=this,c=i,a){if(void 0===s)return l=t=c,s=setTimeout(j,e),u?g(t):r;if(f)return s=setTimeout(j,e),g(c)}return void 0===s&&(s=setTimeout(j,e)),r}return e=b(e)||0,y(i)&&(u=!!i.leading,a=(f="maxWait"in i)?m(b(i.maxWait)||0,e):a,p="trailing"in i?!!i.trailing:p),w.cancel=function(){void 0!==s&&clearTimeout(s),l=0,n=c=o=s=void 0},w.flush=function(){return void 0===s?r:$(v())},w};let g=1,h=document.querySelector('[name="query"]'),j=document.querySelector(".gallery"),$=document.querySelector(".form"),w=document.querySelector(".btn"),T="";async function L(t){return(await fetch(`https://pixabay.com/api/?key=55396873-a47aef8e45c54fcf79144888c&q=${t}&image_type=horizontal&page=${g}&per_page=12`)).json()}function O(t){let e=t.map(({webformatURL:t,largeImageURL:e,likes:i,views:n,comments:o,downloads:a,tags:r})=>`<div class="photo-card">
    <img src="${t}" alt="${r}" />
    <div class="stats">
        <p class="stats-item">
            <i class="material-icons">thumb_up</i>
            ${i}
        </p>
        <p class="stats-item">
            <i class="material-icons">visibility</i>
            ${n}
        </p>
        <p class="stats-item">
            <i class="material-icons">comment</i>
            ${o}
        </p>
        <p class="stats-item">
            <i class="material-icons">cloud_download</i>
            ${a}
        </p>
    </div>
</div>`).join("");j.insertAdjacentHTML("beforeend",e)}h.addEventListener("input",((t=i)&&t.__esModule?t.default:t)(t=>{j.innerHTML="";let e=t.target.value.trim();T=t.target.value.trim(),L(e).then(t=>{O(t.hits)})},500)),$.addEventListener("submit",t=>{t.preventDefault()}),w.addEventListener("click",()=>{g+=1,L(T).then(t=>{let e=Math.ceil(t.totalHits/12);if(g>e){w.style.display="none";return}O(t.hits)})});
//# sourceMappingURL=miniprojectasync.40bd4edb.js.map
