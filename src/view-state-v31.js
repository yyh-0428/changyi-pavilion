// One source of truth for the original poem associations and view names.
export const VERSES=Object.freeze([
 {lines:['银汉低回傍霓裳，','明月窥帘照玉珰。'],theme:'moonlight',view:'overview'},
 {lines:['若教春色妒卿妆，','桃李无言自敛芳。'],theme:'sunset',view:'blossom'},
 {lines:['瑶台纵有月华凉，','不及携卿看夕阳。'],theme:'sunset',view:'overview'},
 {lines:['此生相守鬓成霜，','愿挽星河缀嫁裳。'],theme:'moonlight',view:'starlight'},
]);
export const VIEW_LABELS=Object.freeze({overview:'临水观亭',pineCove:'松汀晚照',moonPath:'花间月洞',slate:'梅径拾光',lintel:'月门框景',fern:'南庭小径',pineGrove:'松下听风',meadow:'草际花径',waterline:'映水听荷',clouds:'云上望亭',rockery:'石畔相依',architecture:'青瓦重檐',bell:'檐铃寄春',inside:'檐下听风',blossom:'花间望亭',garden:'曲径入园',gallery:'疏影水廊',moonGate:'月洞寻幽',tea:'一盏清茗',koi:'锦鳞相随',fish:'临池观鲤',starlight:'星河望亭',boat:'依汀观舟'});
export const defaultVerse=theme=>theme==='moonlight'?0:2;
export const validTheme=theme=>theme==='moonlight'||theme==='sunset';
export const validView=view=>Object.hasOwn(VIEW_LABELS,view);
// Interpolate the camera about its moving target, not through the target. Lift
// long moves across the garden in mid-flight. Endpoints stay exactly unchanged.
const sub=(a,b)=>a.map((v,i)=>v-b[i]),mix=(a,b,t)=>a+(b-a)*t;
function spherical(eye,target){const [x,y,z]=sub(eye,target),r=Math.hypot(x,y,z);return [r,Math.atan2(x,z),Math.asin(Math.max(-1,Math.min(1,y/Math.max(r,1e-6))))];}
export function cameraFlight(from,fromTarget,to,toTarget){const a=spherical(from,fromTarget),b=spherical(to,toTarget),delta=Math.atan2(Math.sin(b[1]-a[1]),Math.cos(b[1]-a[1]));const travel=Math.hypot(...sub(fromTarget,toTarget));return {from,fromTarget,to,toTarget,a,b,delta,lift:Math.min(12,Math.max(0,travel-7)*.50)};}
export function sampleFlight(f,t,minY=.07){if(t<=0)return {position:[...f.from],target:[...f.fromTarget]};if(t>=1)return {position:[...f.to],target:[...f.toTarget]};const s=t*t*(3-2*t),target=f.fromTarget.map((v,i)=>mix(v,f.toTarget[i],s)),r=mix(f.a[0],f.b[0],s),a=f.a[1]+f.delta*s,e=mix(f.a[2],f.b[2],s),h=r*Math.cos(e);const position=[target[0]+h*Math.sin(a),Math.max(minY,target[1]+r*Math.sin(e)+f.lift*Math.sin(Math.PI*s)**2),target[2]+h*Math.cos(a)];return {position,target};}
