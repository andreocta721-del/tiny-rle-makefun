import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs';
let p='/input/'+R('/input')[0],s=F(p,'utf8').split('\n');s.shift();
W(p.replace(/in/g,'out'),s.map(l=>l.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
