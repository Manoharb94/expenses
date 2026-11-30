/* The app is English only. LANG stays so the native widget is told "en". */
var LANG="en";
try{localStorage.removeItem("lang")}catch(e){}
function T(s,v){var o=String(s);if(v)o=o.replace(/\{(\w+)\}/g,function(a,k){return v[k]!==undefined?v[k]:a});return o}
