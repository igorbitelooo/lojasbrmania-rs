/* earcut 2.2.4, (c) Mapbox, licença ISC */
!function(e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define([],e):("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).earcut=e()}(function(){return function r(x,i,u){function f(n,e){if(!i[n]){if(!x[n]){var t="function"==typeof require&&require;if(!e&&t)return t(n,!0);if(o)return o(n,!0);throw(e=new Error("Cannot find module '"+n+"'")).code="MODULE_NOT_FOUND",e}t=i[n]={exports:{}},x[n][0].call(t.exports,function(e){return f(x[n][1][e]||e)},t,t.exports,r,x,i,u)}return i[n].exports}for(var o="function"==typeof require&&require,e=0;e<u.length;e++)f(u[e]);return f}({1:[function(e,n,t){"use strict";function r(e,n,t){t=t||2;var r,x,i,u,f,o=n&&n.length,v=o?n[0]*t:e.length,p=s(e,0,v,t,!0),y=[];if(p&&p.next!==p.prev){if(o&&(p=function(e,n,t,r){var x,i,u,f,o=[];for(x=0,i=n.length;x<i;x++)f=n[x]*r,u=x<i-1?n[x+1]*r:e.length,(f=s(e,f,u,r,!1))===f.next&&(f.steiner=!0),o.push(function(e){var n=e,t=e;for(;(n.x<t.x||n.x===t.x&&n.y<t.y)&&(t=n),n=n.next,n!==e;);return t}(f));for(o.sort(c),x=0;x<o.length;x++)t=function(e,n){var t=function(e,n){var t,r=n,x=e.x,i=e.y,u=-1/0;do{if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){var f=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(f<=x&&u<f&&(u=f,t=r.x<r.next.x?r:r.next,f===x))return t}}while(r=r.next,r!==n);if(!t)return null;var o,v=t,p=t.x,y=t.y,a=1/0;r=t;for(;x>=r.x&&r.x>=p&&x!==r.x&&D(i<y?x:u,i,p,y,i<y?u:x,i,r.x,r.y)&&(o=Math.abs(i-r.y)/(x-r.x),_(r,e)&&(o<a||o===a&&(r.x>t.x||r.x===t.x&&function(e,n){return E(e.prev,e,n.prev)<0&&E(n.next,e,e.next)<0}(t,r)))&&(t=r,a=o)),r=r.next,r!==v;);return t}(e,n);if(!t)return n;n=j(t,e);return q(n,n.next),q(t,t.next)}(o[x],t);return t}(e,n,p,t)),e.length>80*t){for(var a=r=e[0],l=x=e[1],h=t;h<v;h+=t)(i=e[h])<a&&(a=i),(u=e[h+1])<l&&(l=u),r<i&&(r=i),x<u&&(x=u);f=0!==(f=Math.max(r-a,x-l))?32767/f:0}O(p,y,t,a,l,f,0)}return y}function s(e,n,t,r,x){var i,u;if(x===0<d(e,n,t,r))for(i=n;i<t;i+=r)u=f(i,e[i],e[i+1],u);else for(i=t-r;n<=i;i-=r)u=f(i,e[i],e[i+1],u);return u&&N(u,u.next)&&(C(u),u=u.next),u}function q(e,n){if(!e)return e;n=n||e;var t,r=e;do{if(t=!1,r.steiner||!N(r,r.next)&&0!==E(r.prev,r,r.next))r=r.next;else{if(C(r),(r=n=r.prev)===r.next)break;t=!0}}while(t||r!==n);return n}function O(e,n,t,r,x,i,u){if(e){if(!u&&i){for(var f=e,o=r,v=x,p=i,y=f;0===y.z&&(y.z=k(y.x,y.y,o,v,p)),y.prevZ=y.prev,y.nextZ=y.next,(y=y.next)!==f;);y.prevZ.nextZ=null,y.prevZ=null;var a,l,h,s,c,d,Z,g,w=y,M=1;do{for(l=w,c=w=null,d=0;l;){for(d++,h=l,a=Z=0;a<M&&(Z++,h=h.nextZ);a++);for(g=M;0<Z||0<g&&h;)0!==Z&&(0===g||!h||l.z<=h.z)?(l=(s=l).nextZ,Z--):(h=(s=h).nextZ,g--),c?c.nextZ=s:w=s,s.prevZ=c,c=s;l=h}}while(c.nextZ=null,M*=2,1<d)}for(var b,m,z=e;e.prev!==e.next;)if(b=e.prev,m=e.next,i?function(e,n,t,r){var x=e.prev,i=e,u=e.next;if(0<=E(x,i,u))return;var f=x.x,o=i.x,v=u.x,p=x.y,y=i.y,a=u.y,l=f<o?f<v?f:v:o<v?o:v,h=p<y?p<a?p:a:y<a?y:a,s=o<f?v<f?f:v:v<o?o:v,c=y<p?a<p?p:a:a<y?y:a,d=k(l,h,n,t,r),Z=k(s,c,n,t,r),g=e.prevZ,w=e.nextZ;for(;g&&g.z>=d&&w&&w.z<=Z;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;if(g=g.prevZ,w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}for(;g&&g.z>=d;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;g=g.prevZ}for(;w&&w.z<=Z;){if(w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}return 1}(e,r,x,i):function(e){var n=e.prev,t=e,e=e.next;if(0<=E(n,t,e))return;var r=n.x,x=t.x,i=e.x,u=n.y,f=t.y,o=e.y,v=r<x?r<i?r:i:x<i?x:i,p=u<f?u<o?u:o:f<o?f:o,y=x<r?i<r?r:i:i<x?x:i,a=f<u?o<u?u:o:o<f?f:o,l=e.next;for(;l!==n;){if(l.x>=v&&l.x<=y&&l.y>=p&&l.y<=a&&D(r,u,x,f,i,o,l.x,l.y)&&0<=E(l.prev,l,l.next))return;l=l.next}return 1}(e))n.push(b.i/t|0),n.push(e.i/t|0),n.push(m.i/t|0),C(e),e=m.next,z=m.next;else if((e=m)===z){u?1===u?O(e=function(e,n,t){var r=e;do{var x=r.prev,i=r.next.next}while(!N(x,i)&&U(x,r,r.next,i)&&_(x,i)&&_(i,x)&&(n.push(x.i/t|0),n.push(r.i/t|0),n.push(i.i/t|0),C(r),C(r.next),r=e=i),r=r.next,r!==e);return q(r)}(q(e),n,t),n,t,r,x,i,2):2===u&&function(e,n,t,r,x,i){var u=e;do{for(var f,o=u.next.next;o!==u.prev;){if(u.i!==o.i&&function(e,n){return e.next.i!==n.i&&e.prev.i!==n.i&&!function(e,n){var t=e;do{if(t.i!==e.i&&t.next.i!==e.i&&t.i!==n.i&&t.next.i!==n.i&&U(t,t.next,e,n))return 1}while(t=t.next,t!==e);return}(e,n)&&(_(e,n)&&_(n,e)&&function(e,n){var t=e,r=!1,x=(e.x+n.x)/2,i=(e.y+n.y)/2;for(;t.y>i!=t.next.y>i&&t.next.y!==t.y&&x<(t.next.x-t.x)*(i-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next,t!==e;);return r}(e,n)&&(E(e.prev,e,n.prev)||E(e,n.prev,n))||N(e,n)&&0<E(e.prev,e,e.next)&&0<E(n.prev,n,n.next))}(u,o))return f=j(u,o),u=q(u,u.next),f=q(f,f.next),O(u,n,t,r,x,i,0),O(f,n,t,r,x,i,0);o=o.next}}while(u=u.next,u!==e)}(e,n,t,r,x,i):O(q(e),n,t,r,x,i,1);break}}}function c(e,n){return e.x-n.x}function k(e,n,t,r,x){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-t)*x|0)|e<<8))|e<<4))|e<<2))|e<<1))|(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-r)*x|0)|n<<8))|n<<4))|n<<2))|n<<1))<<1}function D(e,n,t,r,x,i,u,f){return(e-u)*(i-f)<=(x-u)*(n-f)&&(t-u)*(n-f)<=(e-u)*(r-f)&&(x-u)*(r-f)<=(t-u)*(i-f)}function E(e,n,t){return(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y)}function N(e,n){return e.x===n.x&&e.y===n.y}function U(e,n,t,r){var x=v(E(e,n,t)),i=v(E(e,n,r)),u=v(E(t,r,e)),f=v(E(t,r,n));return x!==i&&u!==f||(0===x&&o(e,t,n)||(0===i&&o(e,r,n)||(0===u&&o(t,e,r)||!(0!==f||!o(t,n,r)))))}function o(e,n,t){return n.x<=Math.max(e.x,t.x)&&n.x>=Math.min(e.x,t.x)&&n.y<=Math.max(e.y,t.y)&&n.y>=Math.min(e.y,t.y)}function v(e){return 0<e?1:e<0?-1:0}function _(e,n){return E(e.prev,e,e.next)<0?0<=E(e,n,e.next)&&0<=E(e,e.prev,n):E(e,n,e.prev)<0||E(e,e.next,n)<0}function j(e,n){var t=new u(e.i,e.x,e.y),r=new u(n.i,n.x,n.y),x=e.next,i=n.prev;return(e.next=n).prev=e,(t.next=x).prev=t,(r.next=t).prev=r,(i.next=r).prev=i,r}function f(e,n,t,r){e=new u(e,n,t);return r?(e.next=r.next,(e.prev=r).next.prev=e,r.next=e):(e.prev=e).next=e,e}function C(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function u(e,n,t){this.i=e,this.x=n,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d(e,n,t,r){for(var x=0,i=n,u=t-r;i<t;i+=r)x+=(e[u]-e[i])*(e[i+1]+e[u+1]),u=i;return x}n.exports=r,(n.exports.default=r).deviation=function(e,n,t,r){var x=n&&n.length,i=x?n[0]*t:e.length,u=Math.abs(d(e,0,i,t));if(x)for(var f=0,o=n.length;f<o;f++){var v=n[f]*t,p=f<o-1?n[f+1]*t:e.length;u-=Math.abs(d(e,v,p,t))}for(var y=0,f=0;f<r.length;f+=3){var a=r[f]*t,l=r[f+1]*t,h=r[f+2]*t;y+=Math.abs((e[a]-e[h])*(e[1+l]-e[1+a])-(e[a]-e[l])*(e[1+h]-e[1+a]))}return 0===u&&0===y?0:Math.abs((y-u)/u)},r.flatten=function(e){for(var n=e[0][0].length,t={vertices:[],holes:[],dimensions:n},r=0,x=0;x<e.length;x++){for(var i=0;i<e[x].length;i++)for(var u=0;u<n;u++)t.vertices.push(e[x][i][u]);0<x&&(r+=e[x-1].length,t.holes.push(r))}return t}},{}]},{},[1])(1)});

/* Mapa desenhado pela placa de vídeo: cada quadro é desenhado de novo, na posição exata, sem esticar imagem. */
(g => {
  const OX = (180 - 53.6) / 360, OY = .5887;           // centro do RS, para não perder precisão perto da rua
  const VL = `#version 300 es
precision highp float;in vec2 q;in vec4 s;uniform vec2 c,v;uniform float e,w,r;out highp vec2 p;flat out highp float L;
void main(){vec2 A=(s.xy-c)*e,B=(s.zw-c)*e,d=B-A;L=length(d);vec2 u=L>1e-4?d/L:vec2(1.,0.),n=vec2(-u.y,u.x);float h=w+.75/r,t=q.x*2.-1.;
vec2 P=mix(A,B,q.x)+u*t*h+n*q.y*h;p=vec2(dot(P-A,u),q.y*h);gl_Position=vec4(P.x*2./v.x,-P.y*2./v.y,0.,1.);}`,
  FL = `#version 300 es
precision highp float;in highp vec2 p;flat in highp float L;uniform float w,r,a;uniform vec3 k;uniform int m;out vec4 o;
void main(){if(m==2){float y=p.x-clamp(p.x,0.,L),g=clamp(1.-length(vec2(y,p.y))/w,0.,1.);o=vec4(mix(vec3(.1176,.2078,.3725),k,g*g*a),1.);return;}float x=p.x-clamp(p.x,0.,L),f=clamp((w-length(vec2(x,p.y)))*r+.5,0.,1.)*a;o=m==1?vec4(mix(vec3(1.),k,f),1.):vec4(k*f,f);}`,
  VF = `#version 300 es
precision highp float;in vec2 s;uniform vec2 c,v;uniform float e;void main(){vec2 P=(s-c)*e;gl_Position=vec4(P.x*2./v.x,-P.y*2./v.y,0.,1.);}`,
  FF = `#version 300 es
precision highp float;uniform vec3 k;uniform float a;out vec4 o;void main(){o=vec4(k*a,a);}`;
  const VP = `#version 300 es
precision highp float;in vec2 q;in vec2 s;in vec3 k;uniform vec2 c,v;uniform float e;out vec2 p;flat out vec3 f;void main(){p=vec2(q.x*2.-1.,q.y)*8.;f=k;vec2 P=(s-c)*e+p;gl_Position=vec4(P.x*2./v.x,-P.y*2./v.y,0.,1.);}`,
  FP = `#version 300 es
precision highp float;in vec2 p;flat in vec3 f;uniform float r;out vec4 o;void main(){float d=length(p),a=clamp((7.-d)*r+.5,0.,1.);o=vec4(mix(vec3(1.),f,clamp((5.5-d)*r+.5,0.,1.))*a,a);}`;
  const cor = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), N = 16;
  g.PintaGL = cv => {
    // sem placa de vídeo de verdade, devolve nada e a página usa o desenho comum
    const gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance' });
    if (!gl) return null;
    try { const x = gl.getExtension('WEBGL_debug_renderer_info'); if (x && /swiftshader|llvmpipe|softpipe|basic render|software/i.test(gl.getParameter(x.UNMASKED_RENDERER_WEBGL))) return null; } catch {}
    let pl, pf, pp, quad, vaoL, vaoF, vaoP, vivo = true, D = null, db = null; const S = {}, F = {};
    const prog = (a, b, nomes) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); }
      gl.bindAttribLocation(p, 0, nomes ? 'q' : 's'); if (nomes) gl.bindAttribLocation(p, 1, 's'); gl.bindAttribLocation(p, 2, 'k'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) || 'gl');
      const u = {}; for (const n of ['c', 'v', 'e', 'w', 'r', 'a', 'k', 'm']) u[n] = gl.getUniformLocation(p, n); return { p, u }; };
    const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
    const monta = () => { pl = prog(VL, FL, 1); pf = prog(VF, FF); pp = prog(VP, FP, 1); quad = buf(new Float32Array([0, -1, 0, 1, 1, -1, 1, 1]));
      vaoL = gl.createVertexArray(); gl.bindVertexArray(vaoL); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(1); gl.vertexAttribDivisor(1, 1);
      vaoP = gl.createVertexArray(); gl.bindVertexArray(vaoP); for (const i of [0, 1, 2]) gl.enableVertexAttribArray(i); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); gl.vertexAttribDivisor(2, 1);
      vaoF = gl.createVertexArray(); gl.bindVertexArray(vaoF); gl.enableVertexAttribArray(0); gl.enable(gl.BLEND); };
    try { monta(); } catch { return null; }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; });
    cv.addEventListener('webglcontextrestored', () => { for (const k in S) S[k].b = {}; for (const k in F) F[k].b = null; db = null; monta(); vivo = true; api.volta && api.volta(); });
    // trechos de linha separados por região: perto, só vai para a placa o que está na tela
    const lote = (T, tipos, lod) => T.b[tipos + '|' + lod] ||= (() => {
      const { p, s, t } = lod > 11 ? T.s : g.Mapa.leve(T.s, 256 * 2 ** lod), c = [], B = T.s.b; let n = 0, X0 = 9, Y0 = 9, X1 = 0, Y1 = 0;
      for (let i = 0; i < t.length; i++) if (tipos.includes(t[i])) { n += Math.max(0, s[i + 1] - s[i] - 1); X0 = Math.min(X0, B[4 * i]); Y0 = Math.min(Y0, B[4 * i + 1]); X1 = Math.max(X1, B[4 * i + 2]); Y1 = Math.max(Y1, B[4 * i + 3]); }
      const W = (X1 - X0) || 1, H = (Y1 - Y0) || 1, on = new Uint16Array(n), q = new Uint32Array(N * N + 1); let k = 0;
      const cada = f => { k = 0; for (let i = 0; i < t.length; i++) if (tipos.includes(t[i])) for (let j = s[i]; j < s[i + 1] - 1; j++) f(p[2 * j], p[2 * j + 1], p[2 * j + 2], p[2 * j + 3], k++); };
      cada((a, b, x, y, k) => { const z = Math.min(N - 1, ((a + x) / 2 - X0) / W * N | 0) + N * Math.min(N - 1, ((b + y) / 2 - Y0) / H * N | 0); on[k] = z; q[z + 1]++; });
      for (let i = 0; i < N * N; i++) q[i + 1] += q[i];
      const w = q.slice(), d = new Float32Array(4 * n); for (let i = 0; i < N * N; i++) c.push([9, 9, 0, 0]);
      cada((a, b, x, y, k) => { const z = on[k], o = 4 * w[z]++, l = c[z]; d[o] = a - OX; d[o + 1] = b - OY; d[o + 2] = x - OX; d[o + 3] = y - OY;
        if (a < l[0]) l[0] = a; if (x < l[0]) l[0] = x; if (b < l[1]) l[1] = b; if (y < l[1]) l[1] = y; if (a > l[2]) l[2] = a; if (x > l[2]) l[2] = x; if (b > l[3]) l[3] = b; if (y > l[3]) l[3] = y; });
      return { d: buf(d), c, q };
    })();
    let V;
    const linha = (nome, tipos, k, w, a = 1, normal, lod = V.lod) => {
      const T = S[nome]; if (!T || a <= 0) return; const L = lote(T, tipos, lod), m = (w / 2 + 4) / V.e;
      gl.uniform1f(pl.u.w, w / 2); gl.uniform1f(pl.u.a, a); gl.uniform3fv(pl.u.k, cor(k)); gl.uniform1i(pl.u.m, normal === 2 ? 2 : normal ? 0 : 1);
      gl.blendEquation(normal === 1 ? gl.FUNC_ADD : gl.MIN); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindBuffer(gl.ARRAY_BUFFER, L.d);
      let i = 0; while (i < N * N) { const ve = i => { const c = L.c[i]; return L.q[i + 1] > L.q[i] && c[0] < V.x1 + m && c[2] > V.x0 - m && c[1] < V.y1 + m && c[3] > V.y0 - m; };
        if (!ve(i)) { i++; continue; } let j = i + 1; while (j < N * N && (ve(j) || L.q[j + 1] === L.q[j])) j++;
        gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 16 * L.q[i]); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, L.q[j] - L.q[i]); i = j; }
    };
    const cheio = (nome, k, a) => { const T = F[nome]; if (!T) return; T.b ||= buf(T.d); gl.bindBuffer(gl.ARRAY_BUFFER, T.b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.uniform3fv(pf.u.k, cor(k)); gl.uniform1f(pf.u.a, a); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, T.d.length / 2); };
    const comuns = (p, vao) => { gl.useProgram(p.p); gl.bindVertexArray(vao); gl.uniform2f(p.u.c, V.cx - OX, V.cy - OY); gl.uniform2f(p.u.v, V.w, V.h); gl.uniform1f(p.u.e, V.e); if (p.u.r) gl.uniform1f(p.u.r, V.r); };
    const api = {
      linhas(nome, s) { const v = S[nome]; if (v) for (const k in v.b) gl.deleteBuffer(v.b[k].d); if (s) S[nome] = { s, b: {} }; else delete S[nome]; },
      /* área preenchida: anéis [lat, lon]; o que está dentro de outro anel é buraco */
      area(nome, aneis) { if (F[nome]?.b) gl.deleteBuffer(F[nome].b); delete F[nome]; if (!aneis) return;
        const R = g.Mapa.prepara(aneis, aneis.map(() => 0)), A = aneis.map((_, i) => { const r = []; for (let k = R.s[i]; k < R.s[i + 1]; k++) r.push([R.p[2 * k], R.p[2 * k + 1]]); return r; }), O = [];
        const dentro = (r, [x, y]) => { let d = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) d = !d; return d; };
        const pai = A.map((a, i) => A.findIndex((b, j) => j !== i && b.length > 3 && R.b[4 * j] <= R.b[4 * i] && R.b[4 * j + 1] <= R.b[4 * i + 1] && R.b[4 * j + 2] >= R.b[4 * i + 2] && R.b[4 * j + 3] >= R.b[4 * i + 3] && dentro(b, [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2])));
        A.forEach((a, i) => { if (pai[i] >= 0) return; const P = [], H = []; const poe = r => { for (const [x, y] of r) P.push(x - OX, y - OY); }; poe(a); A.forEach((b, j) => { if (pai[j] === i) { H.push(P.length / 2); poe(b); } }); for (const k of g.earcut(P, H)) O.push(P[2 * k], P[2 * k + 1]); });
        F[nome] = { d: new Float32Array(O), b: null }; },
      aquece(lod) { for (const [n, t] of [['terra', [0]], ['mun', [0]], ['est', [2, 3]], ['est', [1]], ['est', [0]]]) if (S[n]) lote(S[n], t, lod); },
      /* bolinhas das lojas: [lat, lon, cor] */
      pontos(l) { if (db) gl.deleteBuffer(db); db = null; const R = g.Mapa.prepara(l.map(p => [p]), l.map(() => 0)); D = new Float32Array(l.flatMap((p, i) => [R.p[2 * i] - OX, R.p[2 * i + 1] - OY, ...cor(p[2])])); },
      /* x, y: canto da tela em pixels do mundo; z: zoom, quebrado mesmo */
      pinta({ x, y, z, w, h, r, asfalto, estr, rota }) {
        if (!vivo) return; const W = Math.round(w * r), H = Math.round(h * r); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        const e = 256 * 2 ** z; V = { e, w, h, r, cx: (x + w / 2) / e, cy: (y + h / 2) / e, x0: x / e, y0: y / e, x1: (x + w) / e, y1: (y + h) / e, lod: Math.max(4, Math.min(12, Math.floor(z))) };
        gl.viewport(0, 0, W, H); gl.clearColor(...cor('#1e355f'), 1); gl.clear(gl.COLOR_BUFFER_BIT);
        // sombra leve em volta do estado (contorno simplificado: é borrada mesmo)
        comuns(pl, vaoL); gl.uniform2f(pl.u.c, V.cx - OX, V.cy - OY - 3 / V.e); linha('terra', [0], '#0c1733', 46, .42, 2, Math.max(3, V.lod - 3));
        comuns(pf, vaoF); cheio('terra', '#fbfcfd', 1); cheio('cidade', '#6f8fc4', .1 * (1 - Math.max(0, Math.min(1, z - 12))));
        comuns(pl, vaoL); linha('terra', [0], '#1e355f', 1.1); const f = (a, b) => Math.max(0, Math.min(1, (z - a) / (b - a)));   // de longe só as rodovias principais; o resto aparece aos poucos
        const perto = f(9, 10), medio = f(7.2, 8.4), menor = f(8.2, 9.4);
        if (asfalto) { if (z > 11) for (const k in S) if (k[0] === 'v') { linha(k, [1], '#c9d2e0', .9, f(12.3, 13.6)); linha(k, [0], '#a3b0c6', 1, f(11, 12.5)); }
          linha('est', [2, 3], '#a3b0c6', 1, menor); linha('est', [1], '#8795b0', 1.2, medio); linha('est', [0], '#566b93', 1.5 + .7 * f(7, 9) + f(12, 15) + 1.5 * f(14.5, 16)); }
        else if (estr) { linha('est', [2, 3], '#e6eaf0', .9, perto); linha('est', [1], '#d9dfe8', 1.1, medio); linha('est', [0], '#c9d1dd', 1.3 + .4 * f(7, 9) + f(12, 15) + 1.5 * f(14.5, 16)); }
        linha('cidade', [0], '#8ea3c6', 1.1, 1 - f(12, 13));
        if (rota) { const C = [].concat(rota); C.forEach((_, k) => linha('rota', [k], '#ffffff', 7, 1, 1)); C.forEach((c, k) => linha('rota', [k], c, 4, 1, 1)); }
        if (D && D.length) { comuns(pp, vaoP); db ||= buf(D); gl.bindBuffer(gl.ARRAY_BUFFER, db); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 20, 8); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, D.length / 5); }
      }
    };
    return api;
  };
})(self);
