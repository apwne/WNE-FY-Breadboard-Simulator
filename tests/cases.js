// Runs inside the simulator page. Each base() returns a named set of parts; each fault changes one thing.
const RED='#e23b3b',BLK='#262626',OR='#f08a24';
const list=o=>Object.values(o);
const CODE_={
 motor:`import WNE103
from machine import Pin
from time import sleep

# Call an object for the Kitronik shield
board = WNE103.KitronikPicoMotor()

# Speed Value from 0 to 100
speed = 100

board.motorOn(1, 'f', speed)
board.motorOn(2, 'f', speed)

sleep(5)

# Stop motors
board.motorOff(1)
board.motorOff(2)
`,
 servo:`from machine import Pin, PWM
import WNE103
import time

AP = WNE103.Servo(15)

# Test the servo by moving it to different angles
while True:
    AP.STServo(0)   # Angle 0
    time.sleep(1)   # Delay for 1 second
    AP.STServo(90)  # Angle 90
    time.sleep(1)   # Delay for 1 second
    AP.STServo(180) # Angle 180
    time.sleep(1)   # Delay for 1 second
`,
 cservo:`from machine import Pin, PWM
import WNE103
import time

AP2 = WNE103.Servo(16)

# Method 1:
AP2.CONServo("power", 100)
time.sleep(2)
AP2.CONServo("power", -100)
time.sleep(2)
AP2.CONServo("power", 0)
time.sleep(2)
`,
 ir:`from machine import ADC, Pin
import time

# Configure GP26 (ADC0) as an analog input
distance_sensor = ADC(26)
led_pin = Pin(17, Pin.OUT)

while True:
    # gets the value from the sensor
    raw_value = distance_sensor.read_u16()  # 16 bits: 0 - 65535 (65536 bits)
    print('Raw Value = {}'.format(raw_value))
    # compares the value and decides if it should turn on the LED or not
    if raw_value >= 40000:
        led_pin.value(1)
    else:
        led_pin.value(0)
    # Delay for readability
    time.sleep(0.1)
`,
 bump:`from machine import Pin
import time

bump = Pin(18, Pin.IN, Pin.PULL_UP)   # input, built-in pull-up
led = Pin(17, Pin.OUT)                # output

while True:
    if bump.value() == 0:      # pressed
        led.value(1)
        print("Pressed: LED on")
    else:                      # released
        led.value(0)
        print("Released: LED off")
    time.sleep(0.1)
`,
 blink:`from machine import Pin
import time

led = Pin(15, Pin.OUT)

while True:
    led.value(1)
    time.sleep(0.5)
    led.value(0)
    time.sleep(0.5)
`,
 drive:`import WNE103
import time

board = WNE103.KitronikPicoMotor()

def GoStraight(speed, secs):
    board.motorOn(1, 'f', speed)
    board.motorOn(2, 'f', speed)
    time.sleep(secs)

GoStraight(80, 2)
board.motorOff(1)
board.motorOff(2)
`,
 ifeq:`speed = 0
if speed == 0:
    print("Stopped")
`,
 sweep:`import WNE103
import time

AP = WNE103.Servo(15)

# should end at 180 degrees
for angle in range(0, 181, 10):
    AP.STServo(angle)
    time.sleep(0.05)
`,
 wiggle:`import WNE103
import time

AP = WNE103.Servo(15)

# should wiggle 3 times
count = 0
while count < 3:
    AP.STServo(45)
    time.sleep(0.5)
    AP.STServo(0)
    time.sleep(0.5)
    count = count + 1
`};
const batt=(x=30,y=-170)=>{const b=mk('batt',{x,y});b.ends=[H(2,0),H(2,1)];return b;};
const B={
 led(){return{bat:batt(),wp:W(H(8,4),H(8,0),RED),led:mk('led',{ends:[H(8,3),H(9,3)],props:{color:'red'}}),res:mk('resistor',{ends:[H(9,4),H(9,1)],props:{ohms:220}})};},
 series(){return{bat:batt(),sw:mk('slide',{c:5,r:4,props:{pos:0}}),w1:W(H(5,3),H(5,0),RED),w3:W(H(7,3),H(7,1),BLK),res:mk('resistor',{ends:[H(6,6),H(11,6)],props:{ohms:220}}),l1:mk('led',{ends:[H(11,5),H(13,5)],props:{color:'red'}}),l2:mk('led',{ends:[H(13,4),H(15,4)],props:{color:'red'}}),wg:W(H(15,3),H(15,1),BLK)};},
 parallel(){return{bat:batt(),l1:mk('led',{ends:[H(8,3),H(9,3)],props:{color:'red'}}),w1:W(H(8,4),H(8,0),RED),r1:mk('resistor',{ends:[H(9,4),H(9,1)],props:{ohms:220}}),l2:mk('led',{ends:[H(15,3),H(16,3)],props:{color:'red'}}),w2:W(H(15,4),H(15,0),RED),r2:mk('resistor',{ends:[H(16,4),H(16,1)],props:{ohms:220}})};},
 reg(){return{bat:batt(),rg:mk('reg',{c:10,r:3}),wi:W(H(12,4),H(13,0),RED),wg:W(H(10,4),H(10,1),BLK),res:mk('resistor',{ends:[H(11,5),H(16,5)],props:{ohms:220}}),led:mk('led',{ends:[H(16,6),H(17,6)],props:{color:'red'}}),wl:W(H(17,7),H(19,1),BLK)};},
 robot(){const r=robotPower();r.dio.props.model='1N5817';r.res.props.ohms=220;const [in6,out,rgnd,vsys,pgnd,dp,dn]=r.ws;delete r.ws;dp.ends[1]=H(31,0);return{...r,in6,out,rgnd,vsys,pgnd,dp,dn,swg:W(H(7,3),H(7,1),BLK)};},
 motors(){const drv=mk('driver',{x:120,y:-300,props:{on:true,pico:{usb:false,gpio:{}}}});const bat=mk('batt',{x:-160,y:-250});bat.ends=[T(drv.id,0),T(drv.id,1)];const m1=mk('motor',{x:560,y:-330});m1.ends=[T(drv.id,2),T(drv.id,3)];const m2=mk('motor',{x:560,y:-170});m2.ends=[T(drv.id,4),T(drv.id,5)];return{drv,bat,m1,m2};},
 servo(type='servo'){const [pico,bat,s,gw]=servoClass(type);return{pico,bat,s,gw};},
 cservo(){const o=B.servo('crservo');o.s.ends[2]=H(22,3);return o;},
 ir(){const pico=mk('pico',{c:3,r:5,props:{usb:true,gpio:{}}});const s=mk('ir',{x:330,y:-150,props:{dist:10}});s.ends=[H(12,3),H(11,1),H(13,0)];
  return{pico,s,vb:W(H(3,4),H(3,0),RED),ag:W(H(10,4),H(10,1),BLK),res:mk('resistor',{ends:[H(21,3),H(27,3)],props:{ohms:220}}),led:mk('led',{ends:[H(27,4),H(28,4)],props:{color:'red'}}),lg:W(H(28,3),H(28,1),BLK)};},
 bump(){const pico=mk('pico',{c:3,r:5,props:{usb:true,gpio:{}}});const sw=mk('micro',{x:330,y:-150});sw.ends=[H(17,1),H(19,3),F(500,-60)];
  return{pico,sw,pg:W(H(5,4),H(5,1),BLK),res:mk('resistor',{ends:[H(21,3),H(27,3)],props:{ohms:220}}),led:mk('led',{ends:[H(27,4),H(28,4)],props:{color:'red'}}),lg:W(H(28,3),H(28,1),BLK)};},
 blink(){const [pico,res,led,lg,pg]=EX.blink.build();pico.props.gpio={};return{pico,res,led,lg,pg};},
 act1(){const sw=mk('micro',{x:300,y:-150});sw.ends=[H(14,3),H(13,0),F(420,-60)];return{bat:batt(),sw,res:mk('resistor',{ends:[H(14,4),H(20,4)],props:{ohms:220}}),led:mk('led',{ends:[H(20,3),H(21,3)],props:{color:'red'}}),lg:W(H(21,4),H(21,1),BLK)};},
 none(){return{pico:mk('pico',{c:3,r:5,props:{usb:true,gpio:{}}})};}
};
const swap=p=>{p.ends=[p.ends[1],p.ends[0]];};
const rep=(s,a,b)=>{if(!s.includes(a))throw Error('text not found '+a);return s.replace(a,b);};
window.CASES=[
 ['C1','led','' ],['C2','series','',null,'slide'],['C3','parallel',''],['C4','reg',''],['C5','robot','',null,'slide'],['C6','motors','motor'],['C7','servo','servo'],['C8','cservo','cservo'],['C9','ir','ir'],['C10','bump','bump',null,'micro'],
 // extra bases, checked so that each fault starts from a clean circuit
 ['B1','blink','blink'],['B2','act1','',null,'micro'],['B3','motors','drive'],['B4','none','ifeq'],['B5','servo','sweep'],['B6','servo','wiggle'],
 ['F1','robot','',o=>swap(o.bat),'slide'],
 ['F2','robot','',o=>{const a=o.dp.ends[1];o.dp.ends[1]=o.dn.ends[1];o.dn.ends[1]=a;},'slide'],
 ['F3','robot','',o=>{o.sw.c=9;o.sw.r=5;o.sw.rot=1;o.in6.ends=[H(9,3),H(9,0)];o.swg.ends=[H(9,4),H(10,1)];delete o.out;},'slide'],
 ['F4','robot','',o=>{o.in6.ends=[H(6,3),H(7,0)];o.out.ends=[H(5,4),H(16,4)];o.led.ends=[H(5,5),H(3,5)];},'slide'],
 ['F5','robot','',o=>{o.out.ends=[H(6,4),H(15,4)];o.dio.ends=[H(16,3),H(20,3)];},'slide'],
 ['F6','robot','',o=>swap(o.dio),'slide'],
 ['F7','robot','',o=>{delete o.pgnd;},'slide'],
 ['F8','robot','',o=>{delete o.rg;delete o.rgnd;delete o.dio;delete o.vsys;o.out.ends=[H(6,4),H(25,4)];},'slide'],
 ['F9','led','',o=>{o.res.ends=[H(9,4),H(9,5)];o.x=W(H(9,6),H(9,1),BLK);}],
 ['F10','led','',o=>{delete o.res;o.x=W(H(9,4),H(9,1),BLK);}],
 ['F11','led','',o=>{o.led.ends=[H(8,3),H(10,3)];}],
 ['F12','led','',o=>{o.res.ends=[H(9,10),H(14,10)];o.x=W(H(14,11),H(14,1),BLK);}],
 ['F13','led','',o=>swap(o.led)],
 ['F14','led','',o=>{o.x=W(H(20,0),H(20,1),RED);}],
 ['F15','motors','motor',o=>{o.m1.ends[1]=F(520,-200);}],
 ['F16','motors','motor',o=>swap(o.m1)],
 ['F17','motors','motor',o=>{o.drv.props.on=false;}],
 ['F18','servo','servo',o=>{delete o.gw;}],
 ['F19','servo','servo',o=>{o.s.ends[2]=H(22,3);}],
 ['F20a','servo','servo',o=>{o.s.ends[1]=H(7,3);}],
 ['F20b','servo','servo',o=>{o.s.ends[1]=H(3,3);}],
 ['F21','ir','ir',o=>{o.s.ends[0]=H(11,3);}],
 ['F22','ir','ir',o=>{o.s.ends[1]=F(330,-60);}],
 ['F23','ir','ir',o=>{o.vb.ends=[H(7,4),H(7,0)];}],
 ['F24','blink','blink',(o,c)=>rep(c,'Pin(15','Pin(16')],
 ['F25','bump','bump',o=>{const s=o.sw.ends;o.sw.ends=[s[0],F(500,-60),s[1]];},'micro'],
 ['F26','bump','bump',o=>{o.sw.ends[0]=H(40,3);},'micro'],
 ['F27','bump','bump',(o,c)=>rep(c,'Pin(18, Pin.IN, Pin.PULL_UP)','Pin(18, Pin.IN)'),'micro'],
 ['F28','act1','',o=>{o.sw.ends=[H(13,1),H(14,3),F(420,-60)];o.x=W(H(14,5),H(14,0),RED);},'micro'],
 ['F29','motors','drive',(o,c)=>rep(c,'secs):','secs)')],
 ['F30','none','ifeq',(o,c)=>rep(c,'==','=')],
 ['F31','motors','drive',(o,c)=>rep(c,"    board.motorOn(1, 'f', speed)","board.motorOn(1, 'f', speed)")],
 ['F32','servo','sweep',(o,c)=>rep(c,'181','180')],
 ['F33','servo','wiggle',(o,c)=>rep(c,'    count = count + 1\n','')],
];
// Follow-up probes after the frozen run: other ways to get an indent wrong. Not part of the 33.
const G="    board.motorOn(1, 'f', speed)\n    board.motorOn(2, 'f', speed)\n    time.sleep(secs)\n";
CASES.push(['X1','motors','drive',(o,c)=>rep(c,G,G.replace(/^    /gm,''))],
 ['X2','motors','drive',(o,c)=>rep(c,"    board.motorOn(2, 'f', speed)","board.motorOn(2, 'f', speed)")],
 ['X3','motors','drive',(o,c)=>rep(c,"    time.sleep(secs)","time.sleep(secs)")],
 ['X4','motors','drive',(o,c)=>rep(c,"    board.motorOn(2, 'f', speed)","      board.motorOn(2, 'f', speed)")],
 ['X5','motors','drive',(o,c)=>rep(c,"    board.motorOn(2, 'f', speed)","  board.motorOn(2, 'f', speed)")],
 ['X6','blink','blink',(o,c)=>c.replace(/^    /gm,'')]);
// Fresh cases, written on 2026-12-29 before any version 3.1 fix was coded. Not part of the 33.
CODE_.shapes=`def total(a,
b):
    """Adds two numbers.
This text starts at the edge."""
    if a > 100: return 100
    values = [a,
b]
    # a comment
# another comment at the edge
    return sum(values)

class Empty: pass

for i in range(2):

    print(total(i,
1))
`;
CASES.push(['N1','servo','wiggle',(o,c)=>rep(c,'    AP.STServo(45)','AP.STServo(45)')],
 ['N2','bump','bump',(o,c)=>rep(c,'        led.value(0)','    led.value(0)')],
 ['N3','blink','blink',(o,c)=>rep(c,'while True:\n    led.value(1)','while True:\n    # turn it on\n\nled.value(1)')],
 ['N4','led','',o=>{o.res.ends=[H(9,4),H(13,4)];}],
 ['N5','robot','',o=>{o.dio.ends=[H(17,3),H(20,3)];},'slide'],
 ['N6','robot','',o=>{delete o.rgnd;},'slide'],
 ['N7','ir','ir',o=>{o.s.ends[0]=H(35,3);}],
 ['N8','servo','servo',o=>{o.s.ends[0]=H(35,13);}],
 ['N9','parallel','',o=>swap(o.l2)],
 ['N10','reg','',o=>{o.wi.ends=[H(11,4),H(13,0)];}],
 ['N11','series','',o=>{o.w1.ends=[H(6,3),H(5,0)];},'slide'],
 ['N12','servo','sweep',(o,c)=>rep(c,'    AP.STServo(angle)','AP.STServo(angle)')],
 ['K1','act1','',o=>{delete o.sw;o.s=mk('slide',{c:13,r:3,props:{pos:0}});o.w=W(H(13,4),H(13,0),RED);},'slide'],
 ['K2','robot','',o=>{o.pc.props.usb=true;},'slide'],
 ['K3','none','shapes'],
 ['K4','series','',o=>{delete o.sw;delete o.w3;o.w1.ends=[H(6,3),H(5,0)];}]);
window.loadCase=i=>{const [id,b,ck,fn]=CASES[i];if(mpRun)stopCode('stop');nextId=1;stateCache.clear();const o=B[b]();let c=ck?CODE_[ck]:'';if(fn){const r=fn(o,c);if(typeof r==='string')c=r;}
 parts=list(o);sel=null;for(const k in anim)delete anim[k];
 const occ=new Map(),clash=[];for(const p of parts)partAtts(p).forEach((a)=>{const k=attKey(a);if(!k)return;if(a.k==='h'&&!isHole(a.c,a.r))clash.push('nohole '+k);if(k.startsWith('h')&&occ.has(k))clash.push(k+' '+p.type+'/'+occ.get(k));occ.set(k,p.type);});
 code.files={'main.py':c};code.active='main.py';edT.value=c;code.target=null;con.textContent='';errLine=0;errMsg='';window.statusLog=[];$('#selLimit').value='10';renderTargets();commit();fitView();return{id,base:b,code:c,clash};};
window.snap=label=>{const was=paneTab;setPane('check');simulate();renderStatus();renderCheck();
 const items=chkItems.map(x=>({lv:x.lv,grp:x.grp,title:x.title,hint:x.hint||'',why:x.grp==='Code'?whyLint(x.title):whyFor(x.title+' '+(x.hint||''))}));
 const health=healthRows.map(r=>[r.ok,r.label]);const readings={};for(const p of parts){const S=sim.parts[p.id];if(S&&S.ro&&!['wire'].includes(p.type))readings[p.type+p.id]=S.ro.map(r=>r.slice(0,2).join(': ')+(r[2]==='warn'||r[2]==='bad'?' ['+r[2]+']':''));}
 const st=$('#status').innerText;setPane(was);return{label,items,health,status:st,readings};};
new MutationObserver(()=>{const t=$('#status').innerText.trim();if(window.statusLog&&statusLog.at(-1)!==t)statusLog.push(t);}).observe($('#status'),{childList:true,subtree:true,characterData:true});
