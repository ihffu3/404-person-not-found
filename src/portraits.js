// 风铃小屋的头像沿革。年份和图名只读屋主原有记录，图版以图名对应。
(() => {
  'use strict';
  const ink='#2c2348',navy='#273b70',blue='#4873c3',aqua='#83d2e3',fog='#c8e9ec',
    sky='#7caef1',violet='#7957a3',rose='#ef9194',red='#df4854',berry='#8e3550',
    apricot='#ffb56f',orange='#ee803f',gold='#ffda69',cream='#fff4c9',paper='#fffcf0',
    leaf='#80bb5c',lime='#c2dc72',pine='#287868',teal='#48b3a1',plum='#593e60',
    brown='#844d3d',oak='#bb744a',tan='#e8b878',iron='#737699',silver='#b5bdcb';

  function pictures({box,pt,line,poly,dot,star,wire}){
    function rect(x,y,w,h,c,shade){
      box(x,y,w,h,ink);box(x+1,y+1,w-2,h-2,c);
      if(shade){box(x+1,y+h-2,w-2,1,shade);box(x+w-2,y+1,1,h-2,shade)}
    }
    function oval(x,y,w,h,c,shade){
      dot(x,y,w,h,ink);dot(x,y,w-1,h-1,shade||c);
      if(shade&&w>2&&h>2)dot(x-1,y-1,w-2,h-2,c)
    }
    function path(c,a,k=1){
      for(let i=2;i<a.length;i+=2)line(a[i-2],a[i-1],a[i],a[i+1],c,k)
    }
    function shape(c,a){
      poly(c,a);path(ink,[...a,a[0],a[1]])
    }
    function cord(c,a){
      path(ink,a,3);path(c,a.map(x=>x+1))
    }
    function mark(x,y,c=paper){box(x,y,3,1,c);pt(x-1,y+1,c)}
    function waves(y=23){
      box(0,y,32,32-y,blue);
      for(let j=0;j<14;j++)box((j*17)%31,y+(j*7)%(32-y),2+j%4,1,j%3?sky:fog)
    }
    function digits(s,x,y,c,k=1){
      const font={1:'26227',5:'74717',7:'71122',9:'75717'};
      for(const ch of s){
        for(let r=0;r<5;r++)for(let t=0;t<3;t++)if(+font[ch][r]&(4>>t))box(x+t*k,y+r*k,k,k,c);
        x+=4*k
      }
    }
    function stem(x,y,n=0){
      line(x,y,x+n,y-9,pine,2);
      shape(leaf,[x+n,y-5,x+n-6,y-7,x+n-7,y-12,x+n-2,y-11,x+n,y-8]);
      shape(lime,[x+n,y-7,x+n+1,y-12,x+n+7,y-14,x+n+6,y-9,x+n+3,y-7]);
      line(x+n-5,y-10,x+n-2,y-8,lime);line(x+n+2,y-9,x+n+5,y-12,pine)
    }
    function claw(x,y,sign){
      const f=a=>a.map((t,i)=>i%2?y+t:x+sign*t);
      shape(red,f([0,11,-2,7,-6,4,-6,-2,-3,-5,0,-5,-2,0,1,2,3,-4,6,-2,7,2,4,7,2,8,2,11]));
      path(rose,f([-4,2,-4,-1,-3,-2]));path(berry,f([-2,6,1,7,4,5]));box(x-1,y+8,3,2,orange)
    }
    function plane(){
      shape(paper,[3,13,29,4,21,27,14,20,10,25,9,18]);
      poly(sky,[9,18,29,4,13,19,10,24]);poly(fog,[14,20,27,7,21,26]);
      path(navy,[9,18,28,5,13,19,21,26]);line(10,24,13,19,ink);box(16,11,3,1,rose)
    }
    function night(){
      box(0,0,32,32,navy);
      for(let i=0;i<26;i++)pt((i*19+5)%32,(i*7+4)%31,i%3?sky:paper);
      star(6,8,cream,2);star(27,18,rose,1)
    }
    function cat(option){
      shape(orange,[4,16,4,5,6,4,12,9,19,9,25,4,27,5,27,18]);
      poly(rose,[6,7,11,12,6,14]);poly(rose,[25,7,20,12,25,13]);
      oval(16,18,12,10,gold,orange);dot(12,22,5,3,cream);dot(20,22,5,3,cream);
      for(const x of [12,16,20])box(x-1,10,2,x===16?4:2,orange);
      for(const x of [9,21])box(x,16,2,3,ink);
      box(15,20,3,1,berry);pt(16,21,ink);box(14,22,2,1,ink);box(17,22,2,1,ink);
      for(const x of [1,26]){box(x,20,5,1,ink);box(x,23,5,1,ink)}
      if(option==='seam'){
        line(20,11,26,8,berry,2);
        for(const x of [21,23,25])line(x-1,10-(x-21)/2,x,13-(x-21)/2,paper)
      }
      if(option==='glasses'){
        oval(10,16,6,5,sky,blue);oval(22,19,6,5,sky,blue);box(15,16,3,2,ink);
        line(7,17,10,13,paper);line(19,20,22,16,paper);box(11,16,2,3,ink);box(23,18,2,3,ink)
      }
    }
    function ferry(stern){
      waves();rect(9,6,14,9,paper,iron);box(8,5,16,2,ink);box(9,5,14,1,red);
      box(15,1,2,5,ink);box(17,2,4,2,red);
      for(const x of [11,15,19])box(x,8,2,3,navy);
      rect(6,12,20,9,cream,tan);
      for(let i=0;i<5;i++)box(8+i*3,14,2,3,stern?gold:blue);
      shape(navy,[3,18,15,20,28,18,24,25,18,26,9,25,5,23]);
      path(red,[5,19,15,21,26,19],2);line(16,19,16,26,iron);
      if(stern){
        box(5,19,22,6,navy);box(5,19,22,2,red);box(11,21,10,2,cream);
        path(silver,[20,20,24,20,24,26,20,26,20,20]);box(20,23,5,1,silver);
        box(8,10,1,6,ink);oval(8,16,4,4,orange,red);dot(8,16,2,2,cream);
        star(8,16,paper,2);box(7,27,4,1,apricot);box(6,29,2,1,gold)
      }
      else for(const x of [7,22]){dot(x,20,2,2,ink);dot(x,20,1,1,silver)}
    }
    function foldBoat(ticket){
      waves(24);
      shape(ticket?red:paper,[4,18,14,6,26,19]);
      poly(ticket?rose:fog,[6,17,14,7,14,20]);
      path(ink,[14,6,14,19]);
      shape(ticket?rose:cream,[2,14,15,19,29,13,23,25,8,25]);
      poly(ticket?red:aqua,[15,20,28,14,22,24,15,24]);
      path(ink,[2,14,15,19,29,13]);
      if(ticket){box(9,20,5,1,paper);box(10,22,4,1,gold);for(let x=18;x<25;x+=2)pt(x,21,cream)}
      else line(3,15,10,24,tan)
    }
    function phones(){
      path(ink,[4,19,4,11,9,5,12,4,19,4,24,7,26,12,26,19],3);
      path(aqua,[5,18,5,12,10,6,13,5,20,5,24,8,27,13,27,17]);
      for(const x of [3,23]){
        rect(x,15,6,11,blue,navy);rect(x===3?8:20,14,4,13,iron,navy);box(x+2,17,2,5,sky)
      }
      path(ink,[25,26,25,28,20,30,14,30]);box(12,29,4,2,navy)
    }
    function peg(x,y,warm=false){
      const c=warm?apricot:tan;
      shape(c,[x,y,x+3,y,x+4,y+8,x+6,y,x+8,y,x+6,y+11,x+6,y+19,x+2,y+19,x+2,y+11]);
      line(x+4,y+12,x+4,y+18,brown);box(x+1,y+8,6,4,ink);box(x+2,y+9,4,2,silver);
      box(x+2,y+1,1,5,cream);pt(x+4,y+9,navy)
    }
    function lens(x,y,r){
      oval(x,y,r,r,silver,iron);dot(x,y,r-2,r-2,navy);dot(x,y,2,2,ink);
      box(x-2,y-3,3,2,sky);pt(x-1,y-3,paper)
    }
    function ticket(c){
      rect(3,7,26,18,c,berry);box(5,9,21,1,cream);box(5,22,21,1,cream);
      box(7,12,9,2,cream);box(7,16,6,1,cream);box(7,18,8,1,cream);
      for(let y=8;y<24;y+=2)pt(20,y,ink)
    }
    function pencil(c,shade){
      shape(c,[4,27,8,15,21,3,28,10,15,23]);
      poly(tan,[5,26,8,15,15,22]);poly(ink,[4,28,6,22,10,26]);
      path(brown,[8,15,12,16,12,20,15,23]);line(12,17,23,6,paper);
      line(14,21,26,9,shade,2);line(19,6,25,12,navy,2);line(19,6,25,12,fog)
    }
    function blades(tool){
      const c=tool?red:gold,shade=tool?berry:orange;
      for(const [x,X] of [[6,21],[22,7]]){
        if(!tool){
          line(x,4,X,20,ink,3);line(x+1,5,X+1,21,silver);line(x+2,5,X+2,20,paper);
          oval(X+1,23,6,6,gold,shade);dot(X+1,23,3,3,ink);dot(X+1,23,2,2,fog)
        }else{
          const s=x>14?1:-1;
          path(ink,[14,14,14+4*s,9,17+4*s,3],4);
          path(silver,[15,15,15+4*s,10,18+4*s,4],2);
          path(ink,[13,13,13+6*s,20,13+8*s,26],5);path(c,[14,14,14+6*s,21,14+8*s,27],3)
        }
      }
      oval(16,15,3,3,iron,navy);pt(16,15,cream)
    }
    function cup(iced){
      shape(fog,[5,6,26,6,23,27,9,27]);
      poly(iced?aqua:berry,[8,14,24,14,22,26,10,26]);
      dot(16,14,8,2,iced?paper:red);box(11,17,2,7,iced?fog:rose);box(21,19,1,6,iced?blue:plum);
      oval(16,6,11,3,paper,silver);dot(16,6,8,1,aqua);mark(8,10)
    }
    function sheet(c=paper,shade=tan){
      rect(6,3,21,26,c,shade);box(9,6,11,2,brown);
      for(let y=11;y<=24;y+=4){box(9,y,12-y%3,1,iron);box(21,y,3,1,red)}
    }
    function folded(){
      shape(tan,[26,19,26,28,17,28]);shape(cream,[17,28,17,19,26,19])
    }
    function plank(){
      rect(3,8,26,17,tan,brown);
      for(let i=0;i<6;i++)box(i%2?5:21,11+i*2,3+i%4,1,oak);
      for(const x of [6,25]){dot(x,11,1,1,brown);pt(x,11,cream)}
    }
    function lamp(x,y){
      rect(x-4,y-8,9,5,navy,iron);rect(x-4,y+5,9,4,navy,iron);
      oval(x,y,7,6,red,berry);dot(x-1,y-1,4,4,orange);
      box(x-3,y-4,2,8,gold);box(x-3,y-4,2,3,cream);box(x+2,y-4,2,8,berry);
      box(x-4,y-6,9,1,tan);box(x-4,y+6,9,1,tan)
    }
    function tape(reverse){
      rect(2,6,28,20,reverse?silver:navy,ink);rect(4,8,24,12,reverse?teal:apricot,brown);
      box(7,11,18,7,ink);dot(reverse?21:10,14,5,5,plum);
      for(const x of [10,21]){oval(x,14,3,3,silver);dot(x,14,1,1,ink)}
      box(14,13,4,3,paper);
      shape(iron,[9,21,23,21,25,25,7,25]);
      if(reverse)path(cream,[21,9,7,9,10,8]);
      else path(berry,[9,9,24,9,21,8]);
      for(const x of [5,12,20,27])pt(x,23,ink)
    }
    function tower(){
      for(const x of [10,20])box(x,16,3,14,navy);
      line(11,18,21,27,iron,2);line(21,18,11,27,iron,2);
      rect(7,10,18,8,red,berry);box(12,11,4,5,rose);
      shape(blue,[5,10,9,6,16,4,23,6,27,10]);box(15,2,2,3,navy);
      box(6,16,20,2,ink);box(9,12,3,1,cream)
    }
    function posy(x,y,c){
      for(const [a,b] of [[0,-2],[2,0],[0,2],[-2,0]])dot(x+a,y+b,1,1,c);
      box(x,y,2,2,orange)
    }
    function dry(stalk){
      path(stalk,[16,28,12,18,8,15,6,9]);path(stalk,[13,19,11,12,14,7]);
      path(stalk,[15,28,20,15,25,10]);path(stalk,[18,21,17,14,20,8]);
      for(const [x,y] of [[6,9],[10,14],[14,6],[20,9],[25,10],[19,15],[21,17]]){
        dot(x,y,2,2,stalk===pine?cream:tan);pt(x,y,stalk)
      }
      box(12,22,8,2,red);pt(18,24,berry)
    }
    function bucket(empty){
      path(ink,[5,15,5,7,10,3,20,3,25,7,25,15],2);
      box(10,2,11,4,oak);box(11,2,7,1,cream);
      shape(empty?iron:blue,[5,13,26,13,23,27,9,27]);
      box(10,16,3,9,empty?silver:sky);box(14,17,1,8,paper);
      oval(16,13,12,4,empty?navy:silver,iron);dot(16,13,9,2,empty?ink:aqua);
      if(!empty){mark(12,12);box(19,14,4,1,sky)}
      box(22,18,2,6,navy);pt(6,14,cream)
    }
    function bowl(x,y,c){
      shape(c,[x-12,y,x+12,y,x+9,y+6,x+5,y+9,x-5,y+9,x-9,y+6]);
      rect(x-5,y+9,11,3,cream,tan);
      oval(x,y,12,3,c,silver);dot(x,y,9,1,fog);
      path(blue,[x-9,y+4,x-5,y+6,x+4,y+6,x+8,y+4]);box(x-4,y+4,5,1,paper)
    }
    function spoon(){
      line(11,18,24,3,ink,5);line(12,19,25,4,paper,3);line(14,20,27,5,silver);
      oval(11,21,8,7,cream,silver);dot(11,21,5,4,fog);mark(8,18)
    }
    function window(light=false){
      box(0,0,32,32,light?tan:navy);rect(2,2,28,28,light?gold:blue,plum);
      if(!light){dot(21,9,4,4,cream);dot(19,8,4,4,blue);star(8,8,cream,1);
        for(const x of [2,7,20,25]){const y=x%3+19;box(x,y,5,10,navy);box(x+1,y+1,2,2,gold)}
      }
      box(15,3,3,27,brown);box(3,13,26,3,brown);box(15,3,1,24,tan);box(3,13,26,1,tan);rect(0,27,32,4,tan,brown)
    }
    function twinkle(x,y,c,r=4){
      const p=[0,-1,.28,-.3,1,-.25,.46,.23,.61,1,0,.54,-.71,1,-.44,.12,-1,-.25,-.36,-.3];
      shape(c,p.map((v,i)=>Math.round(v*r)+(i%2?y:x)))
    }
    function boot(x,y,c,darker){
      const a=[0,0,10,0,10,12,16,14,17,18,0,18].map((n,i)=>n+(i%2?y:x));
      shape(c,a);rect(x-1,y-2,13,5,c,darker);
      box(x+1,y+4,2,7,paper);box(x+1,y+13,3,4,darker);box(x+1,y+16,15,2,ink);box(x+5,y+15,10,1,gold);
      pt(x+7,y+7,gold)
    }
    function tiltStamp(){
      shape(berry,[4,21,23,16,25,22,6,27]);shape(oak,[4,18,22,13,24,19,6,24]);
      line(12,10,14,17,ink,6);line(13,10,15,17,brown,4);
      oval(13,9,6,5,tan,brown);mark(11,7)
    }
    return {
      '圆白菜切面'(){
        oval(16,16,13,13,leaf,pine);oval(16,16,10,11,lime,leaf);dot(16,16,7,8,cream);
        for(const d of [-1,1]){
          path(pine,[16,25,16+d*6,19,16+d*6,13,16+d*3,10,16+d,12,16+d*3,16]);
          path(leaf,[16,21,16+d*3,18,16+d*2,15]);path(paper,[16,26,16+d*8,20,16+d*9,14])
        }
        box(15,19,3,7,paper);mark(10,6)
      },
      '举着笔的左钳'(){
        path(ink,[6,29,7,24,13,20],5);line(7,29,12,22,red,3);
        line(10,22,25,3,ink,5);line(11,22,26,4,gold,3);box(24,4,5,4,rose);
        shape(tan,[11,21,14,24,6,29]);box(6,27,2,2,ink);claw(14,13,-1)
      },
      '两片叶子发了芽'(){oval(16,24,11,5,brown,plum);dot(13,23,6,2,oak);stem(16,22);star(25,7,paper,2)},
      '蓝色开机画面'(){
        rect(3,4,26,21,cream,iron);rect(5,6,22,16,blue,navy);box(13,25,6,2,navy);rect(9,27,14,3,silver);
        for(let i=0;i<4;i++)box(11+5*(i%2),9+4*(i>>1),4,3,[red,lime,sky,gold][i]);
        box(10,18,12,1,fog);box(10,18,4,1,teal);pt(24,23,pine)
      },
      '一枚弹簧'(){
        for(let y=6;y<=24;y+=6){oval(15,y,9,3,fog,iron);dot(15,y,6,1,blue)}
        for(let y=6;y<24;y+=6){line(23,y,6,y+6,ink,3);line(23,y+1,7,y+7,silver);mark(14,y+4)}
        box(14,27,8,2,ink);star(25,7,paper,2)
      },
      '缺了 N 的键盘'(){
        rect(1,6,30,20,iron,navy);
        for(let r=0;r<3;r++)for(let j=0;j<7;j++){
          const x=3+4*j,y=8+4*r;
          if(r===2&&j===5){box(x,y,3,3,ink);pt(x+1,y+1,brown)}
          else{box(x,y,3,3,silver);box(x,y,3,2,cream);pt(x+1,y+1,iron)}
        }
        box(8,20,16,3,cream);box(8,22,16,1,silver);
        rect(21,22,10,9,gold,orange);path(navy,[23,28,23,24,28,28,28,24])
      },
      '格子作业纸'(){
        rect(5,3,22,26,paper,tan);
        for(let x=7;x<26;x+=3)box(x,9,1,16,aqua);
        for(let y=9;y<26;y+=3)box(7,y,19,1,aqua);
        box(8,6,9,1,blue);path(red,[16,16,19,19,25,11],2);box(21,26,4,1,red)
      },
      '尖头飞机'(){plane();box(2,20,5,1,paper);box(5,28,7,1,cream)},
      '飞机窗外的月亮'(){
        box(0,0,32,32,iron);oval(16,16,13,15,fog,silver);oval(16,16,10,13,navy);
        dot(16,12,5,5,cream);dot(14,11,5,5,navy);star(22,8,paper,1);
        poly(blue,[7,19,17,21,24,19,21,25,13,27]);poly(fog,[6,17,23,22,11,23,8,22]);pt(13,6,sky)
      },
      '缺角的眼镜盒'(){
        shape(blue,[3,8,23,8,29,14,29,23,3,23]);box(4,17,24,4,navy);
        for(const x of [10,21])oval(x,15,5,4,fog,sky);
        box(14,14,4,2,ink);rect(3,19,27,6,teal,pine);box(13,19,6,3,gold);mark(7,12)
      },
      '公用黄猫'(){cat()},
      '右耳有针脚的猫'(){cat('seam')},
      '戴歪眼镜的黄猫'(){cat('glasses')},
      '旧渡轮正脸'(){ferry(false)},
      '挂灯的船尾'(){night();ferry(true)},
      '纸折的小渡轮'(){foldBoat(false)},
      '红票小帆船'(){foldBoat(true)},
      '黑底半卷胶片'(){
        box(0,0,32,32,'#16162b');oval(11,12,9,9,iron,navy);oval(11,12,4,4,silver,iron);
        dot(11,12,2,2,ink);rect(5,11,13,16,navy,ink);box(5,11,12,2,gold);box(5,24,12,2,orange);
        box(17,13,13,13,oak);box(19,16,8,7,plum);
        for(let x=18;x<30;x+=3){pt(x,14,cream);pt(x,24,cream)}
      },
      '借来的耳机'(){phones();box(3,20,6,2,red);box(23,20,6,2,red)},
      '一串风铃'(){
        line(16,0,16,7,ink);oval(16,9,9,4,teal,blue);
        for(let i=0;i<4;i++){
          const x=8+i*5,y=[14,17,14,15][i];
          box(x,11,1,y-10,navy);rect(x-1,y,4,7-i%2,[rose,gold,sky,teal][i],brown);pt(x,y+1,paper)
        }
        line(16,13,16,23,ink);shape(rose,[14,23,18,23,19,30,15,29]);star(24,7,paper,2)
      },
      '双镜头'(){
        rect(6,3,20,26,navy,ink);box(8,5,16,2,silver);box(7,8,3,15,iron);
        lens(16,11,5);lens(16,22,6);rect(25,12,4,7,silver);pt(22,7,red)
      },
      '一把木夹'(){peg(4,7);peg(19,5);peg(11,10,true)},
      '晒片架上的麻雀'(){
        wire(0,16,31,16,2,ink);rect(3,18,11,12,navy);box(5,20,7,7,iron);box(5,16,2,5,tan);
        line(19,14,19,18,brown);line(22,14,22,18,brown);shape(brown,[9,9,19,13,14,16]);
        oval(19,12,7,5,cream,tan);oval(23,8,5,5,oak,brown);dot(19,12,4,2,brown);
        box(24,7,2,2,ink);box(27,9,4,2,gold);pt(24,7,paper)
      },
      '镜头盖'(){
        oval(16,16,13,13,navy,ink);oval(16,16,11,11,iron,navy);dot(16,16,9,9,navy);
        for(let y of [11,14,17,20]){box(6,y,6,1,silver);box(20,y,6,1,silver)}
        box(14,15,4,2,iron);mark(11,6)
      },
      '一顶纸帽'(){
        shape(paper,[3,21,15,5,28,21]);poly(fog,[16,7,27,21,16,21]);line(15,6,15,19,navy);
        rect(3,20,26,6,cream,tan);box(6,22,12,1,iron);box(19,22,5,1,red);box(12,12,1,6,iron)
      },
      '铅笔画的船长'(){
        box(0,0,32,32,cream);oval(16,18,9,10,paper,tan);
        shape(paper,[5,11,3,6,9,3,23,3,29,7,25,12]);rect(6,10,20,4,iron);
        star(16,7,iron,2);box(11,16,2,2,ink);box(20,16,2,2,ink);
        path(ink,[11,21,14,20,16,21,18,20,21,21]);box(14,24,5,1,plum);
        for(let i=0;i<6;i++)line(7+i,21,9+i,25,iron)
      },
      '两根筷子'(){
        for(const x of [3,10]){line(x,25,x+15,3,ink,4);line(x+1,26,x+16,4,red,2);line(x+12,10,x+14,7,gold,2);pt(x+1,28,tan)}
        path(berry,[8,16,12,19,17,21],2)
      },
      '方口保温桶'(){
        path(ink,[8,14,8,5,23,5,23,14],2);box(11,4,11,4,brown);
        rect(6,10,21,19,teal,pine);rect(4,9,24,6,paper,silver);
        rect(12,16,9,7,cream,tan);box(10,24,14,2,aqua);box(8,15,2,9,fog)
      },
      '绿葱一把'(){
        for(const [i,x] of [4,10,15,21,26].entries()){
          const y=3+i%2*3;
          line(x,y,14+i,20,pine,3);line(x+1,y,15+i,20,i%2?lime:leaf);line(14+i,20,10+i*2,27,paper,2);
          pt(10+i*2,29,brown)
        }
        rect(10,16,13,5,red,berry);box(11,17,8,1,rose)
      },
      '缺口船票'(){
        ticket(red);dot(3,16,4,3,ink);dot(2,16,4,3,cream);digits('5',22,13,paper)
      },
      '三角孔'(){
        ticket(orange);shape(ink,[16,10,23,21,9,21]);poly(fog,[16,12,21,20,11,20]);star(23,9,paper,2)
      },
      '五角硬币'(){
        oval(16,16,13,13,apricot,brown);oval(16,16,11,11,gold,oak);dot(16,16,9,9,apricot);
        for(let k=0;k<16;k++)pt(16+10*Math.sin(k*Math.PI/8),16+10*Math.cos(k*Math.PI/8),cream);
        digits('5',13,11,brown,2);star(8,7,paper,2)
      },
      '黄色剪刀'(){blades(false)},
      '裂了角的字典'(){
        rect(5,3,22,26,red,berry);rect(5,23,21,6,cream,brown);box(6,4,4,19,berry);box(7,4,1,18,rose);
        rect(12,7,12,9,gold,tan);box(14,9,8,2,brown);box(14,13,6,1,brown);
        path(ink,[26,17,23,19,24,22,21,24,22,28]);box(9,25,9,1,tan);box(11,25,3,5,teal)
      },
      '冰裂杯'(){
        cup(true);path(navy,[16,8,14,12,17,17,13,22,15,26]);path(blue,[17,17,21,15,23,11]);
        path(blue,[15,20,10,17,8,18]);star(20,9,paper,2)
      },
      '折角菜单'(){sheet();folded();box(16,4,9,2,red);pt(13,24,teal)},
      '缸沿上的桂花'(){
        shape(oak,[5,14,27,14,24,26,19,29,12,29,7,25]);
        oval(16,14,13,5,tan,brown);dot(16,14,10,2,plum);
        box(9,19,3,5,tan);line(19,25,22,20,brown,2);path(pine,[26,3,22,8,15,10,8,12]);
        posy(10,12,gold);posy(18,9,cream);posy(23,7,gold);posy(22,17,gold)
      },
      '九号木牌'(){
        path(ink,[6,12,16,3,25,12]);plank();digits('9',13,11,brown,2);box(7,22,10,1,cream)
      },
      '长柄花伞'(){
        path(ink,[15,3,15,26,13,29,10,28,10,25],2);
        shape(red,[3,16,5,10,10,6,15,4,22,7,26,10,29,16,24,14,20,16,16,14,12,16,8,14]);
        shape(rose,[10,15,12,8,16,5,20,11,21,16,16,14,12,16]);posy(16,11,cream);
        pt(7,12,paper);pt(23,11,paper)
      },
      '写满字的收条'(){
        sheet(fog,silver);
        for(let y=8;y<25;y+=3)for(let x=9;x<22;x+=4)path(navy,[x,y,x+1,y-1,x+3,y]);
        oval(21,22,5,5,rose,berry);dot(21,22,3,3,paper);star(21,22,red,2)
      },
      '一截短铅笔'(){pencil(gold,orange)},
      '订书钉'(){
        for(let i=0;i<3;i++){
          const x=4+i*3,y=5+i*6;
          path(ink,[x,y+6,x,y,x+15,y,x+15,y+6],3);
          path(silver,[x+1,y+7,x+1,y+1,x+16,y+1,x+16,y+7]);box(x+2,y+1,8,1,paper)
        }
        star(20,6,paper,2)
      },
      '一盏校样灯'(){
        night();cord(silver,[21,26,24,12,17,6,12,10]);oval(22,27,6,3,blue,navy);
        poly('#ffd17361',[9,12,13,13,22,29,0,29]);dot(10,15,4,4,gold);
        shape(teal,[3,15,6,8,13,6,17,10,18,15]);box(6,10,4,1,aqua);
        shape(cream,[3,22,16,21,13,28,1,28]);line(6,24,13,24,oak);box(7,26,4,1,red)
      },
      '旧北箭头'(){
        oval(16,16,13,13,cream,oak);
        for(let k=0;k<16;k++)pt(16+10*Math.sin(k*Math.PI/8),16+10*Math.cos(k*Math.PI/8),brown);
        shape(red,[16,5,21,19,16,16,11,19]);shape(blue,[16,26,11,19,16,16,21,19]);dot(16,17,1,1,ink)
      },
      '卷角地图'(){
        shape(cream,[4,5,11,8,19,4,28,6,28,25,19,23,12,28,4,25]);
        line(11,8,12,27,tan);line(19,4,19,23,tan);
        path(aqua,[6,21,12,18,16,10,21,13,25,10],2);path(red,[7,9,13,13,19,15,22,19]);
        shape(tan,[22,24,27,18,28,25]);star(21,17,red,2)
      },
      '两条蓝虚线'(){
        rect(2,4,28,24,cream,tan);
        for(let i=0;i<8;i++){
          const x=4+3*i;box(x,8+Math.round(Math.sin(i*.7)*3),2,2,blue);box(x,20+Math.round(Math.cos(i)*3),2,2,navy)
        }
        dot(6,9,2,2,blue);dot(25,22,2,2,navy)
      },
      '夜班小红灯'(){night();box(13,2,7,25,navy);lamp(16,16);star(11,13,paper,2)},
      '磁带正面'(){tape(false)},
      '磁带反面'(){tape(true)},
      '话筒开关'(){
        rect(11,12,11,18,iron,navy);oval(16,9,9,8,silver,iron);
        for(let y of [5,8,11,14])box(10,y,13,1,navy);
        box(12,4,2,10,fog);rect(13,17,7,10,navy);box(14,18,5,5,red);box(15,19,3,1,cream)
      },
      '旧水塔'(){tower()},
      '戴耳机的水塔'(){
        tower();path(ink,[3,13,4,7,9,2,21,2,26,7,27,13],3);
        path(cream,[4,14,5,8,10,3,22,3,27,8,28,14]);
        for(const x of [2,24]){rect(x,11,6,11,blue,navy);box(x+2,13,2,5,aqua)}
        path(ink,[26,21,25,25,20,29,16,30])
      },
      '小收音机'(){
        line(24,10,9,2,navy,2);dot(9,2,1,1,red);
        rect(3,9,26,19,red,berry);rect(5,11,22,5,cream,apricot);
        for(let x=7;x<24;x+=3)box(x,12,1,2,navy);
        box(12,12,2,3,red);oval(11,21,5,5,iron,navy);
        for(let y=18;y<=24;y+=2)box(8,y,7,1,navy);
        oval(22,21,4,4,cream,tan);box(22,18,1,4,ink)
      },
      '一颗橙皮糖'(){
        for(const x of [3,28]){
          const m=x<10?1:-1;
          shape(gold,[x,9,x+m*9,16,x,24,x+m,18,x-m,15,x+m,12]);line(x,14,x+m*5,16,orange)
        }
        oval(16,16,9,9,orange,red);
        for(let i=0;i<8;i++)line(16,16,16+Math.cos(i*Math.PI/4)*6,16+Math.sin(i*Math.PI/4)*6,gold);
        mark(12,11);pt(16,16,cream)
      },
      '夜空天线'(){
        night();box(3,26,26,6,ink);box(3,26,26,1,violet);
        path(silver,[9,26,16,7,22,26,12,18,19,18,10,26]);box(15,4,2,22,silver);dot(16,5,2,2,red);
        path(aqua,[10,4,8,7,10,10]);path(aqua,[21,4,23,7,21,10]);pt(16,5,paper)
      },
      '小口琴'(){
        rect(2,10,28,13,iron,navy);box(3,11,26,3,paper);box(4,15,24,5,ink);
        for(let i=0;i<8;i++)box(5+i*3,15,1,5,apricot);
        box(8,21,12,1,paper);star(23,9,paper,2)
      },
      '弯头钳'(){blades(true)},
      '窗边的八根弦'(){
        window();rect(5,5,22,22,navy,plum);
        for(let i=0;i<8;i++){box(8+i*2,7,1,17,i%2?cream:gold);pt(8+i*2,23-i,orange)}
        box(6,24,20,2,brown);star(19,12,paper,2)
      },
      '桃子印章'(){
        rect(6,3,20,26,cream,tan);oval(16,16,10,10,red,berry);
        dot(13,15,4,4,paper);dot(19,15,4,4,paper);poly(paper,[9,15,23,15,16,23]);
        shape(leaf,[16,12,17,8,22,8,20,11]);path(rose,[16,13,14,15,15,18]);pt(12,14,rose)
      },
      '两枝满天星'(){dry(pine)},
      '干花书签'(){rect(7,3,18,27,cream,tan);box(13,0,5,7,berry);dry(brown)},
      '一只小水桶'(){bucket(false)},
      '一只空桶'(){bucket(true)},
      '咬钩的鲫鱼'(){
        box(0,0,32,32,blue);line(26,0,26,9,ink);
        path(silver,[26,7,28,11,27,15,23,15,22,12]);shape(iron,[3,11,12,18,3,25,5,18]);
        shape(navy,[11,13,13,9,21,10,20,15]);oval(16,18,10,7,fog,teal);
        dot(21,16,2,2,ink);pt(22,15,paper);path(blue,[17,18,13,21,13,17]);box(23,19,3,1,berry);
        for(const [x,y] of [[3,6],[9,8],[26,25]])dot(x,y,1,1,fog)
      },
      '歪歪扭扭一个鱼字'(){
        rect(4,2,24,28,paper,tan);
        path(blue,[13,5,8,12],2);path(blue,[12,7,21,6,16,12],2);
        path(blue,[9,20,8,12,22,11,21,20,9,20],2);line(15,12,16,20,blue,2);line(9,16,21,15,blue);
        line(7,25,24,23,blue,2);pt(23,10,blue)
      },
      '白耳朵'(){
        shape(paper,[3,23,6,5,16,14,26,4,29,25,21,29,10,29]);
        poly(rose,[6,16,7,9,12,15]);poly(rose,[20,15,25,8,26,16]);
        path(ink,[8,20,10,21,12,20]);path(ink,[20,20,22,21,24,20]);box(15,22,3,2,rose)
      },
      '缠线团'(){
        wire(0,21,16,20,8,berry);oval(17,16,11,11,rose,red);
        for(let i=0;i<5;i++)line(9+i*2,12-i,13+i*3,24-i,berry);
        for(let i=0;i<5;i++)line(9+i,22-i,23+i,14-i,cream);
        path(berry,[25,20,28,25,25,28,30,28])
      },
      '落满毛的纸箱'(){
        rect(6,12,21,16,tan,oak);shape(oak,[6,13,12,7,24,7,27,13]);box(8,11,17,4,brown);
        shape(tan,[6,12,17,14,11,19,2,17]);shape(apricot,[17,14,27,12,30,16,22,19]);
        for(let i=0;i<11;i++){const x=7+i*7%19,y=10+i*11%17;path(paper,[x,y,x+1,y+1,x+2,y])}
        rect(14,20,5,8,apricot)
      },
      '带缺口的碗'(){bowl(16,15,paper);shape(ink,[8,12,13,12,11,17]);pt(11,14,blue)},
      '一块压菜石'(){
        rect(5,18,23,9,pine,navy);oval(16,18,13,4,lime,leaf);
        shape(iron,[7,16,9,9,15,6,22,8,25,14,22,18,11,18]);
        poly(silver,[9,14,11,9,15,7,21,9,16,14]);mark(13,9)
      },
      '蓝花汤勺'(){spoon();posy(11,21,blue);box(22,9,3,2,blue)},
      '啤酒瓶底的绿'(){
        oval(16,16,14,14,pine,navy);oval(16,16,11,11,teal,pine);oval(16,16,8,8,leaf,pine);
        for(let i=0;i<16;i++)pt(16+12*Math.cos(i*.393),16+12*Math.sin(i*.393),lime);
        dot(15,15,4,4,pine);mark(12,8,cream);mark(20,23,lime)
      },
      '窗框一角'(){window();box(3,4,5,23,brown);box(3,23,27,4,tan);box(7,4,1,19,cream);star(20,20,cream,2)},
      '蓝布帘上的星星'(){
        window(true);shape(blue,[4,3,24,3,16,17,20,26,4,26]);box(6,4,3,22,sky);
        box(4,16,13,2,red);twinkle(15,9,gold);star(8,12,cream,2);star(10,22,rose,3)
      },
      '橡皮上画的小鱼'(){
        shape(rose,[3,13,7,7,28,7,28,19,23,25,3,25]);rect(3,13,21,13,cream,tan);
        poly(paper,[4,12,8,8,27,8,23,12]);oval(15,19,5,3,fog);
        shape(blue,[7,16,11,19,7,22]);pt(17,19,navy);pt(20,16,blue);pt(21,14,blue)
      },
      '一截蓝铅笔'(){pencil(sky,blue)},
      '衣架一只'(){
        cord(fog,[11,8,12,5,16,4,19,7,18,10,15,12,15,14]);
        cord(teal,[15,14,3,21,3,24,27,24,27,21,15,14]);box(13,13,6,3,red);pt(16,13,cream)
      },
      '印歪的取衣牌'(){
        path(ink,[15,8,10,5,13,2,20,3,19,7],2);
        shape(cream,[6,12,13,5,19,5,26,12,26,28,6,28]);oval(16,9,3,2,tan);
        path(berry,[8,17,21,12,24,20,11,25,8,17]);line(11,19,20,15,red,2);
        line(13,22,18,20,red);box(15,26,7,1,brown)
      },
      '两只夹子并排'(){wire(0,10,31,10,2,navy);peg(6,6);peg(18,7,true)},
      '门缝里的一架飞机'(){
        box(0,0,32,32,navy);rect(-4,-2,14,36,oak,brown);rect(22,-2,14,36,oak,brown);
        box(9,0,2,32,tan);box(22,0,2,32,tan);box(11,22,11,10,gold);plane();oval(26,18,3,3,gold,oak)
      },
      '红面球拍'(){
        cord(tan,[5,25,16,14]);line(4,24,7,27,ink,2);line(5,24,8,27,blue);oval(18,13,11,11,red,berry);
        line(10,12,15,6,rose,2);oval(24,25,4,4,paper,silver)
      },
      '对折的借阅卡'(){
        rect(4,6,24,20,cream,tan);box(16,7,1,18,brown);
        for(let i=11;i<=21;i+=3){box(6,i,9,1,blue);box(18,i,8,1,iron)}
        box(6,8,7,1,brown);box(18,8,5,1,brown);
        shape(paper,[4,6,12,3,17,6,17,25,12,21,4,25]);line(12,4,12,21,tan);
        for(let y=9;y<21;y+=3)line(5,y,10,y-2,navy);
        dot(22,19,3,3,red);dot(22,19,2,2,cream);pt(22,19,red)
      },
      '红圆章'(){
        oval(16,16,13,13,red,berry);dot(16,16,11,11,cream);dot(16,16,10,10,red);dot(16,16,9,9,cream);
        twinkle(16,15,red,6);box(13,22,7,1,red);pt(7,19,berry);pt(25,13,berry)
      },
      '蓝色卡匣'(){
        for(let j=0;j<3;j++){rect(7+j*2,3+j*3,17,12,[cream,paper,tan][j],iron);box(10+j*2,5+j*3,10,1,brown)}
        rect(4,11,24,17,blue,navy);box(5,12,22,2,sky);rect(9,15,14,7,cream,iron);box(11,17,9,2,blue);
        rect(12,23,8,4,silver);pt(15,24,navy)
      },
      '两只蟹钳'(){
        claw(9,11,-1);claw(22,11,1);
        line(8,21,15,26,ink,3);line(23,21,17,26,ink,3);
        line(8,22,15,27,red,2);line(23,22,17,27,red,2);star(16,8,paper,1)
      },
      '芦花一束'(){
        for(const [x,y] of [[4,6],[12,4],[20,8],[28,5]]){
          line(x,y,15,29,pine);line(x,y,x+2,14,brown,2);
          for(let j=0;j<7;j++)line(x+j*.28,y+j,x-2+j%2*5,y+j-2,cream,2)
        }
        path(leaf,[4,16,14,23,25,17],2);box(10,22,12,2,red);line(13,23,9,28,berry,2)
      },
      '缺角的招牌'(){
        path(ink,[4,12,4,5,12,5],2);plank();
        for(let i=0;i<3;i++){const x=7+i*6;box(x,13,4,6,berry);box(x+1,14,2,3,cream)}
        poly(tan,[21,24,28,18,28,22,25,25]);
        path(ink,[21,24,25,20,25,21,28,18]);poly('#96c3eb',[22,25,27,20,25,22,29,18,29,25]);
        box(8,20,13,1,pine)
      },
      '两只叠起来的碗'(){bowl(16,17,paper);bowl(16,8,fog)},
      '半杯梅汤'(){cup(false);dot(16,15,2,2,plum);pt(15,14,rose)},
      '盖歪的木头章'(){rect(3,16,26,14,paper,tan);box(18,20,8,7,red);box(20,22,4,3,paper);tiltStamp()},
      '冰砖小月牙'(){
        shape(aqua,[4,9,13,4,27,8,27,23,17,28,5,24]);
        poly(fog,[5,9,13,5,26,8,17,12]);poly(sky,[17,13,26,9,26,23,17,27]);line(17,13,17,26,fog);
        dot(11,17,5,6,cream);dot(13,15,4,5,aqua);mark(20,11);star(25,6,paper,2)
      },
      '一颗黄铜钉'(){
        shape(oak,[7,27,16,10,23,15]);line(9,24,18,11,gold,2);oval(20,11,9,8,gold,oak);
        line(14,15,24,6,brown,2);line(16,15,25,7,cream);mark(15,7)
      },
      '蓝釉的弯角'(){
        shape(blue,[5,4,15,4,15,15,17,17,28,17,28,27,13,27,7,22,5,18]);
        path(sky,[7,6,7,16,10,21,14,24,25,24],2);
        path(fog,[13,6,13,16,16,19,26,19]);posy(12,20,cream);star(9,7,paper,2)
      },
      '木头水平尺'(){
        rect(1,10,30,13,tan,brown);rect(7,12,18,8,lime,pine);
        for(const x of [12,19])box(x,13,1,6,ink);
        oval(16,16,3,3,cream,leaf);box(4,14,1,5,oak);box(26,14,1,5,oak);pt(15,15,paper)
      },
      '刻度尺'(){
        shape(tan,[2,20,23,4,30,12,9,28]);line(9,26,28,12,oak,2);
        for(let i=0;i<10;i++){const x=4+i*2,y=20-Math.round(i*1.5),h=i%3?2:4;line(x,y,x+h-1,y+h,navy)}
        pt(9,25,cream)
      },
      '缺角的场记板'(){
        shape(navy,[4,13,27,13,27,22,22,28,4,28]);
        shape(ink,[3,10,26,3,27,8,4,14]);box(4,13,24,4,ink);
        for(let i=0;i<4;i++){const x=6+i*5;line(x,10-i*1.5,x+2,11-i*1.5,paper,2);line(x,15,x+2,13,paper,2)}
        box(7,20,17,1,silver);box(7,23,11,1,cream);box(20,23,2,1,red);pt(4,11,red)
      },
      '锯齿形票根'(){
        ticket(berry);
        for(let y=8;y<=24;y+=4){poly(ink,[26,y+1,30,y-1,30,y+3]);poly(cream,[27,y+1,31,y-1,31,y+3])}
        digits('7',22,13,gold)
      },
      '后排一把扇子'(){
        night();for(let i=0;i<4;i++){oval(3+8*i,26,5,6,red,berry)}
        shape(cream,[16,26,2,12,6,7,12,4,19,4,25,7,30,13]);
        for(const x of [4,8,12,16,20,24,28])line(16,26,x,Math.round(5+Math.abs(x-16)*.53),oak);
        box(15,24,3,6,brown);pt(16,25,gold)
      },
      '小黑夹'(){
        path(ink,[9,18,6,12,8,5,22,5,25,12,22,18],3);path(silver,[10,19,7,13,9,6,23,6,26,13,23,19]);
        shape(ink,[4,17,27,17,23,27,8,27]);box(5,18,21,2,iron);box(8,25,16,1,navy);mark(10,6)
      },
      '两只耳机'(){
        for(const [x,y] of [[8,10],[22,14]]){
          wire(x-2,y+7,x+6,31,3,ink);rect(x-2,y,5,12,cream,iron);oval(x,y,6,6,paper,silver);oval(x,y,4,4,navy,iron);
          box(x-1,y-1,2,2,sky)
        }
        box(7,17,3,1,red);box(21,21,3,1,blue)
      },
      '亮着的脚灯'(){
        night();box(0,23,32,9,brown);
        for(let i=0;i<3;i++){
          const x=5+i*11;
          poly('#ffe28940',[x-6,4,x+6,4,x+3,21,x-3,21]);
          poly('#ffe28960',[x-4,10,x+4,10,x+2,21,x-2,21]);oval(x,21,5,4,gold,orange);
          rect(x-5,22,11,5,navy);dot(x,20,2,2,paper)
        }
      },
      '隔壁楼的被面'(){
        window();box(0,0,32,2,navy);wire(0,8,31,8,1,ink);
        rect(5,9,23,18,red,berry);box(8,11,17,12,rose);
        for(let x=10;x<25;x+=6)for(let y=13;y<23;y+=7)posy(x,y,cream);
        box(6,7,3,5,tan);box(23,7,3,5,tan)
      },
      '方格布上的 17'(){
        rect(3,4,26,24,cream,tan);
        for(let i=0;i<6;i++){box(5+i*4,5,1,22,rose);box(4,6+i*4,24,1,rose)}
        digits('17',9,11,navy,2);pt(5,5,ink);pt(26,26,ink)
      },
      '一双长筒靴'(){boot(11,6,teal,pine);boot(3,10,red,berry)},
      '三根不同颜色的鞋带'(){
        for(let i=0;i<3;i++){
          const y=4+i*8;
          cord([red,blue,gold][i],[2,y,8,y+3,14,y,20,y+3,27,y]);box(2,y,3,2,cream);box(26,y,3,2,silver)
        }
      },
      '剥到一半的橘子'(){
        oval(16,15,11,11,apricot,orange);
        for(let i=0;i<8;i++)line(16,15,16+Math.cos(i*Math.PI/4)*9,15+Math.sin(i*Math.PI/4)*9,cream);
        shape(orange,[5,14,10,17,14,13,17,19,22,15,27,14,25,24,20,27,10,26,5,20]);
        shape(gold,[8,16,3,18,2,24,6,27,12,20]);pt(19,21,berry);mark(12,8);
        shape(leaf,[15,6,18,2,24,2,21,5,17,7]);line(15,6,13,3,brown,2)
      },
      '两个橘皮圈'(){
        for(const [x,y] of [[11,11],[21,21]]){
          oval(x,y,9,9,orange,red);dot(x,y,6,6,cream);dot(x,y,5,5,pine);mark(x-3,y-7,gold)
        }
      },
      '八瓣花'(){
        for(let k=0;k<8;k++){const a=k*Math.PI/4;oval(Math.round(16+9*Math.cos(a)),Math.round(16+9*Math.sin(a)),4,4,k%2?apricot:gold,orange)}
        oval(16,16,5,5,red,berry);dot(15,15,2,2,cream)
      },
      '一枚铜哨'(){
        oval(7,15,5,5,tan,brown);dot(7,15,2,2,navy);rect(12,9,18,8,gold,oak);
        oval(15,17,9,9,tan,oak);oval(15,17,6,6,apricot,brown);
        box(17,9,5,3,brown);box(26,13,4,3,brown);mark(12,13);star(24,7,paper,2)
      },
      '鞋带打的结'(){
        cord(rose,[14,15,6,5,2,10,5,15,18,16,26,13,27,6,20,7,14,15,6,25]);
        cord(red,[15,15,23,26]);rect(12,13,8,7,red,berry);box(14,14,4,1,paper)
      },
      '盒盖的小凹坑'(){
        rect(3,5,26,23,teal,pine);rect(5,7,22,18,fog,silver);
        oval(16,16,8,6,teal,pine);posy(15,16,cream);dot(23,10,4,3,sky);dot(23,9,4,3,navy);box(22,11,4,1,iron);mark(21,13)
      },
      '白瓷勺缺了一角'(){spoon();shape(ink,[4,17,9,18,5,22])},
      '钥匙穿过勺柄'(){
        spoon();rect(21,7,5,21,gold,oak);box(24,23,5,4,oak);box(24,18,4,3,oak);
        oval(23,8,6,6,gold,brown);dot(23,8,3,3,ink);line(21,10,25,5,paper,2);pt(23,9,silver)
      },
      '旧汤锅配了两只新耳朵'(){
        for(let x of [0,23]){rect(x,12,9,8,apricot,oak);box(x+2,15,5,2,brown);box(x+1,13,5,1,gold)}
        rect(6,11,20,16,iron,navy);box(8,13,3,12,silver);rect(4,10,24,5,silver,iron);
        rect(12,6,8,5,brown);box(14,8,4,2,navy);box(9,16,14,2,fog);pt(21,22,brown)
      },
      '蓝线头绕在指上'(){
        shape(apricot,[8,28,8,18,5,14,7,11,12,16,12,6,15,3,18,6,18,14,23,14,27,18,24,28]);
        for(let y of [8,10,12])line(11,y,18,y+1,blue,2);
        path(navy,[18,12,23,8,26,10,27,14,30,15]);line(19,15,19,20,oak);line(22,15,22,20,oak);box(14,5,2,2,cream)
      },
      '缝歪的一颗星'(){
        box(0,0,32,32,blue);for(let x=0;x<32;x+=6)box(x,0,2,32,navy);
        shape(gold,[12,3,19,11,29,9,22,17,28,26,16,23,9,29,10,20,2,15,12,12]);
        for(const [x,y] of [[12,9],[15,10],[19,13],[23,12],[20,17],[22,21],[15,21],[12,22],[8,16]])box(x,y,2,1,brown);
        path(rose,[10,24,6,22,7,29,3,28])
      },
      '一只手在窗边'(){
        window(true);shape(apricot,[15,24,7,16,9,14,13,17,11,8,13,7,16,14,15,5,17,4,19,13,20,6,22,7,22,15,25,10,27,11,24,21,24,25]);
        rect(14,22,12,6,teal,pine);box(14,24,10,1,aqua)
      },
      '盛馄饨的白瓷碗'(){
        bowl(16,16,paper);
        for(const [x,y] of [[9,14],[15,12],[21,15],[14,16]]){
          shape(cream,[x-3,y,x,y-3,x+4,y,x+3,y+2,x-2,y+2]);line(x,y,x+2,y+1,tan)
        }
        box(8,17,2,1,pine);box(17,14,1,2,leaf);line(22,10,24,6,paper)
      },
      '笔筒上的一圈竹篾'(){
        for(let i=0;i<4;i++)line(12+i*3,17,5+i*7,3+i%2,ink,3);
        for(let i=0;i<4;i++)line(13+i*3,17,6+i*7,4+i%2,[red,leaf,gold,aqua][i],2);
        rect(7,13,19,16,blue,navy);box(9,14,3,11,sky);rect(5,17,23,6,tan,oak);
        for(let x=6;x<=24;x+=4)line(x,18,x+2,21,brown)
      },
      '小港的条纹灯塔'(){
        night();waves(25);shape(paper,[12,11,20,11,24,27,8,27]);box(11,14,10,4,red);box(10,21,12,4,red);
        rect(11,6,11,6,gold,orange);box(9,11,15,2,ink);shape(red,[9,6,16,2,23,6]);star(16,8,paper,2);
        poly('#ffde7e9a',[21,8,32,4,32,12,21,9])
      },
      '斜在窗台上的一束光'(){
        window();poly('#ffed94c4',[22,3,29,3,15,28,5,28]);line(23,8,15,21,cream);
        star(12,27,paper,2);box(6,28,10,1,gold)
      },
      '一截打弯的竹篾'(){
        path(ink,[4,26,2,15,6,7,14,3,20,4,26,10,24,18,19,21,13,19],4);
        path(tan,[5,27,3,16,7,8,15,4,21,5,27,11,25,19,20,22,14,20],2);
        line(6,8,13,5,cream);box(3,19,3,1,brown);box(23,16,5,1,brown);line(14,20,10,14,tan)
      },
      '窗下两只小红灯'(){
        window();box(0,0,32,2,brown);
        for(const x of [8,23]){box(x,2,1,8,ink);lamp(x,15);box(x-1,23,3,5,red);pt(x,28,gold)}
      },
      '弯着腰的半只兔子'(){
        night();oval(26,21,9,8,tan,oak);line(19,16,28,26,brown);line(26,14,20,26,brown);
        shape(cream,[12,17,6,6,8,3,14,7,16,11,17,3,20,4,23,12,19,21]);
        line(8,5,13,12,rose,2);line(19,5,19,13,rose,2);
        oval(12,20,9,7,cream,tan);oval(9,19,3,3,teal,pine);pt(8,18,paper);box(3,22,3,2,red);
        line(19,26,30,21,oak);line(21,16,31,18,tan)
      },
      // 照相馆、针线摊和伞铺
      '裁纸刀头'(){
        shape(cream,[2,11,21,3,29,19,9,28]);path(oak,[6,14,19,9,23,17]);line(5,24,27,4,navy);
        shape(silver,[2,28,7,15,18,5,26,13,16,24]);poly(paper,[3,27,8,16,16,9,18,12]);
        path(iron,[7,16,15,23,10,13,19,20]);shape(orange,[11,11,21,1,30,10,20,20]);
        line(15,11,22,4,cream,2);line(19,16,27,8,brown,2);line(20,12,24,8,ink,3);mark(20,10);star(5,24,paper,2)
      },
      '文竹坐小船'(){
        waves(24);shape(cream,[2,17,13,20,29,16,24,24,19,26,8,25]);poly(aqua,[13,21,28,17,23,24,14,25]);
        path(navy,[3,18,13,23,28,17]);line(14,7,14,20,pine,2);
        for(const [x,y,d] of [[14,7,-1],[14,6,1],[14,11,-1],[14,13,1]]){
          line(x,y+3,x+10*d,y-3,pine);
          for(let i=2;i<=9;i+=2){
            const u=x+d*i,v=y+3-Math.floor(i*.6);
            line(u,v,u+d,v-3,i%4?pine:leaf);line(u,v+1,u+d*2,v+2,leaf)
          }
        }
        box(12,14,4,4,oak);box(10,14,8,2,brown);pt(13,19,paper)
      },
      '六张脸的窗户'(){
        rect(1,3,30,26,tan,brown);box(2,4,28,1,cream);
        for(let j=0;j<6;j++){
          const x=7+j%3*9,y=j<3?11:22;
          rect(x-4,y-5,9,11,[aqua,lime,rose,gold,sky,fog][j],plum);
          dot(x,y,3,3,[brown,navy,berry,ink,oak,plum][j]);box(x-2,y-1,5,4,j%2?cream:tan);
          box(x-1,y-2,j%2?3:2,1,cream);pt(x-1,y,ink);pt(x+1,y,ink);pt(x,y+2,red);
          box(x-2,y+3,5,1,j%2?teal:red);pt(x+2,y-3,paper);
          if(j===0)box(x-2,y-2,4,1,brown);
          if(j===1)box(x-1,y-4,3,2,navy);
          if(j===2){box(x-4,y-2,2,3,berry);box(x+3,y-2,2,3,berry)}
          if(j===4){box(x-3,y,7,1,plum);pt(x-1,y,paper);pt(x+1,y,paper)}
          if(j===5)box(x-1,y+1,3,1,cream)
        }
      },
      '沾红墨的指头'(){
        shape(apricot,[4,20,7,18,12,19,4,9,5,5,9,4,16,12,18,10,22,11,26,14,29,20,26,27,19,30,13,27,6,24]);
        poly(rose,[22,13,28,20,25,26,19,29,15,26,22,25]);path(brown,[17,12,20,16]);line(22,12,24,15,brown);
        dot(8,8,4,4,berry);dot(8,7,3,3,red);line(6,7,8,5,rose,2);pt(7,5,paper);
        box(11,10,2,3,red);dot(16,5,1,2,red);pt(19,4,berry);path(oak,[6,21,11,21,14,23])
      },
      '铜顶针一枚'(){
        oval(16,21,12,6,tan,brown);box(4,10,25,12,ink);box(5,10,23,12,oak);
        box(7,11,14,12,tan);box(9,12,3,11,gold);box(24,11,3,11,brown);
        oval(16,10,12,6,gold,oak);dot(16,10,9,3,brown);dot(16,11,8,2,plum);
        for(let i=0;i<6;i++)for(let j=0;j<2;j++){
          const x=6+i*4,y=15+j*4+(i===0||i===5?-2:i===1||i===4?-1:0);
          box(x,y,2,2,brown);pt(x,y,ink);pt(x,y+2,cream)
        }
        box(12,24,9,1,cream);mark(8,7)
      },
      '橘子罐头'(){
        shape(aqua,[7,7,24,7,24,10,27,13,27,26,24,29,7,29,4,26,4,13,7,10]);
        rect(6,3,20,6,red,berry);for(let x=8;x<=23;x+=3)box(x,4,1,3,rose);
        box(6,14,20,12,gold);box(8,26,16,2,orange);
        for(const [x,y] of [[11,15],[20,16],[12,22],[21,23]]){
          dot(x,y,4,3,orange);path(cream,[x-3,y,x-2,y-2,x+1,y-2]);line(x,y,x+2,y+2,red)
        }
        box(7,12,2,13,'#fffde093');box(22,11,2,2,paper);mark(11,10)
      },
      '布头扎的小粽子'(){
        shape(pine,[3,20,11,6,22,5,29,21,19,28,10,25]);shape(leaf,[4,20,11,6,19,27]);shape(lime,[11,6,22,5,28,20,18,24]);
        for(let y=9;y<20;y+=4)line(12,y,22,y-1,teal);
        for(let x=8;x<17;x+=3)box(x,18,1,2,cream);
        path(cream,[5,16,15,19,25,12],2);line(11,8,19,26,paper);
        path(red,[15,18,12,13,9,13,9,16,15,18,20,14,22,16,21,18,15,18,22,23],2);
        line(15,19,12,24,berry,2);box(15,18,2,2,cream)
      },
      '蜷起来的伞尖'(){
        shape(blue,[4,30,9,21,12,13,16,11,20,14,24,24,28,30]);
        poly(aqua,[7,29,13,15,15,13,12,28]);path(navy,[16,16,18,24,22,28]);path(paper,[20,20,24,27]);
        path(ink,[13,13,12,8,16,3,22,3,26,6,24,10,20,10],4);
        path(silver,[14,14,13,9,17,4,23,4,27,7,25,11,21,11],2);
        rect(10,13,11,5,orange,brown);box(12,14,4,1,cream);star(19,4,paper,2)
      },
      '一朵铁皮花'(){
        path(pine,[15,17,16,23,14,30],2);shape(leaf,[15,27,20,22,26,23,21,27]);
        for(const [x,y] of [[15,7],[22,10],[23,18],[16,22],[9,18],[8,10]]){
          oval(x,y,5,5,aqua,iron);line(x-2,y+1,x+2,y-2,paper);pt(x+2,y+2,navy)
        }
        oval(16,14,5,5,tan,brown);oval(16,14,3,3,silver,iron);line(14,16,18,12,ink)
      },
      '补了蓝角的红伞'(){
        path(ink,[14,3,14,26,17,28,21,27,22,23],3);path(tan,[15,3,15,27,18,29,22,28,23,24]);
        shape(red,[2,18,4,11,10,7,15,5,22,7,27,11,30,18,25,16,21,17,15,16,10,18,6,16]);
        poly(rose,[4,15,6,11,13,7,9,14]);path(berry,[10,17,12,10,15,6,20,10,22,16]);
        shape(blue,[21,17,19,10,24,9,28,13,30,18,25,16]);
        for(const [x,y] of [[19,11],[20,14],[22,10],[24,12],[27,15]])box(x,y,2,1,paper)
      },
      // 晚报跑场、汽水摊母女
      '缺个角的底片袋'(){
        shape(apricot,[3,9,19,9,22,6,28,6,28,22,22,28,3,28]);
        shape(navy,[7,4,24,2,26,17,9,19]);
        for(let i=0;i<5;i++){box(9+3*i,5-Math.floor(i/3),2,1,cream);box(10+3*i,16-Math.floor(i/3),2,1,cream)}
        for(const x of [10,17])rect(x,7,6,7,oak,brown);
        shape(tan,[3,13,10,15,19,15,28,11,28,22,22,28,3,28]);
        path(brown,[4,14,16,21,27,13]);rect(7,19,13,6,cream,oak);box(9,21,7,1,berry);box(21,24,2,2,ink)
      },
      '看台上一把大伞'(){
        for(let i=0;i<4;i++){
          const x=2+2*i,y=15+i*4;box(x,y,30,4,iron);box(x,y,30,1,fog);box(x,y+3,30,1,navy)
        }
        box(15,3,2,20,ink);
        shape(gold,[1,15,5,9,12,6,19,6,26,9,30,15,24,14,19,15,14,14,9,15,6,14]);
        poly(red,[3,14,6,10,14,7,9,14]);poly(teal,[16,7,23,9,26,14,20,14]);
        for(const [x,c] of [[8,blue],[16,red],[24,pine]]){
          dot(x,18,3,3,ink);box(x-2,19,4,2,tan);rect(x-3,21,7,6,c,navy);pt(x-1,22,cream)
        }
      },
      '车把上的后视镜'(){
        cord(silver,[5,24,10,24,22,15]);line(3,26,27,26,ink,4);line(4,27,25,27,silver);
        rect(3,23,11,7,plum,ink);box(5,24,6,1,iron);
        oval(20,11,9,9,silver,plum);dot(20,11,7,7,aqua);
        poly(teal,[14,11,20,9,26,12,24,16,18,17]);path(paper,[16,15,19,11,21,11,24,15]);mark(17,6);star(26,5,cream,2)
      },
      '黄线绣的小鸭子'(){
        box(0,0,32,32,navy);for(let i=0;i<31;i+=4){box(i,0,1,32,blue);box(0,i,32,1,'#5474ba77')}
        shape(gold,[4,16,9,18,14,15,21,15,24,20,21,25,13,26,7,24]);dot(19,12,6,6,gold);
        shape(orange,[23,12,29,13,23,15]);box(19,10,2,2,ink);pt(19,10,paper);
        path(orange,[10,20,16,22,19,19]);for(const [x,y] of [[6,19],[9,22],[13,24],[17,23],[20,22],[16,10],[19,8],[21,9]])box(x,y,2,1,paper);
        path(gold,[8,24,5,28,2,28,1,26]);pt(27,22,cream)
      },
      '拧开的铃盖'(){
        oval(12,21,10,7,silver,iron);dot(12,20,8,4,navy);
        for(const [x,t] of [[6,red],[10,teal],[14,gold]]){rect(x,16,5,8,t,brown);box(x+1,19,3,1,cream)}
        oval(20,10,9,7,fog,iron);dot(20,10,7,5,blue);dot(20,10,5,4,silver);
        path(iron,[18,9,22,8,21,12,18,11]);box(20,8,1,5,plum);mark(15,6);star(27,4,paper,2)
      },
      '蓝白围裙'(){
        cord(navy,[10,10,11,4,14,2,18,2,21,5,21,10]);cord(blue,[10,14,3,12,1,16]);cord(blue,[20,14,27,12,30,15]);
        shape(paper,[10,8,21,8,22,15,27,27,5,27,9,15]);
        for(const x of [11,14,17,20])box(x,9,2,18,blue);
        for(const x of [8,23])box(x,19,1,7,blue);
        rect(11,16,10,8,aqua,blue);box(13,17,6,1,cream);dot(15,20,1,1,gold);box(6,25,20,1,navy)
      },
      '绿色冰棍'(){
        rect(13,17,6,13,tan,oak);shape(leaf,[8,21,8,8,11,3,20,3,23,7,23,21]);
        box(10,8,2,11,lime);box(20,7,2,13,pine);box(9,19,13,2,teal);box(14,5,4,1,cream);
        box(16,8,2,8,lime);box(17,9,1,7,pine);box(10,20,3,5,leaf);dot(11,25,1,2,teal);
        dot(23,26,1,2,pine);mark(11,6);star(25,9,paper,2)
      },
      '三只小瓶盖'(){
        for(const [x,y,c] of [[9,11,teal],[22,11,red],[16,22,gold]]){
          oval(x,y,7,7,c,brown);dot(x,y,5,5,cream);
          for(const [dx,dy] of [[0,-6],[0,6],[-6,0],[6,0],[-4,-4],[4,-4],[-4,4],[4,4]])pt(x+dx,y+dy,ink);
          dot(x,y,4,4,c);star(x,y,paper,2);pt(x-2,y-2,cream)
        }
      },
      '有道划痕的铃铛'(){
        rect(5,21,23,6,iron,navy);rect(1,20,8,5,red,berry);
        oval(16,18,12,6,silver,iron);oval(16,14,11,10,aqua,blue);
        path(paper,[8,16,8,12,12,8,16,7],2);
        path(navy,[21,8,15,14,18,14,12,20]);path(fog,[22,9,16,15,19,15,13,21]);
        rect(14,2,6,4,silver,iron);star(23,17,paper,2)
      },
      // 鞋摊的描边和印刷班的反字
      '一只黄胶鞋'(){
        dot(15,26,14,3,blue);dot(16,26,12,2,aqua);
        shape(gold,[13,6,26,6,26,25,5,25,3,22,4,19,13,16]);
        poly(orange,[23,8,25,8,25,24,5,24,4,22,21,22]);
        rect(11,4,17,5,gold,orange);box(6,20,4,1,paper);box(15,10,2,6,cream);box(4,24,23,2,ink);
        for(let x=5;x<27;x+=4)box(x,26,2,1,navy);box(18,12,5,2,red);pt(7,27,paper)
      },
      '露在雨鞋里的猫耳朵'(){
        shape(orange,[9,14,9,3,15,7,20,7,26,3,26,15]);poly(rose,[10,6,13,9,10,11]);poly(rose,[24,6,21,9,24,10]);
        box(13,10,2,2,ink);box(20,10,2,2,ink);box(16,8,2,2,brown);
        shape(gold,[10,13,25,13,25,28,5,28,3,24,10,20]);poly(orange,[22,15,24,15,24,27,5,27,6,25,21,25]);
        rect(8,12,20,5,gold,orange);box(5,26,21,2,ink);box(12,18,2,4,cream);
        for(const x of [9,21]){dot(x,14,3,2,brown);box(x-2,13,5,3,cream);pt(x-1,15,oak);pt(x+1,15,oak)}
      },
      '半张描红纸'(){
        shape(cream,[6,2,26,2,26,23,22,21,20,25,17,23,14,27,10,25,6,29]);
        for(const x of [8,16,24])box(x,4,1,x===24?17:20,rose);
        for(const y of [4,12,20])box(8,y,17,1,rose);
        path(red,[13,7,19,7,21,9,20,13,17,16,19,19,17,22,13,22,12,17,10,11,11,8,13,7]);
        for(const [x,y] of [[12,5],[15,5],[18,5],[20,6],[22,7]])pt(x,y,berry);
        line(19,27,27,16,ink,3);line(20,28,28,17,red);box(18,29,2,1,brown)
      },
      '小脚丫长大了'(){
        box(0,0,32,32,pine);for(let i=2;i<=30;i+=4)box(1,i,3,1,teal);
        shape(cream,[15,12,17,9,23,8,27,10,26,15,23,20,24,25,22,28,17,27,16,22,17,18,14,15]);
        for(const [x,y,r] of [[16,5,2],[21,4,1],[24,4,1],[27,6,1],[29,8,1]])dot(x,y,r,r,cream);
        dot(9,19,4,4,gold);dot(10,25,3,3,gold);
        for(const [x,y] of [[5,15],[7,13],[9,12],[11,12],[13,13]])pt(x,y,gold);
        path(rose,[18,12,23,12,20,18,21,24]);box(6,29,19,1,teal)
      },
      '镜像的川字'(){
        shape(iron,[4,4,24,4,28,8,28,28,8,28,4,24]);rect(4,4,21,21,silver,iron);
        box(6,6,17,17,navy);
        for(const [x,w] of [[8,2],[13,2]]){box(x,8,w,13,cream);box(x+2,9,1,12,tan)}
        path(tan,[18,9,18,17,21,20],2);path(cream,[17,8,17,16,20,20],2);
        box(10,26,8,1,fog);mark(23,5)
      },
      '上下两道准线'(){
        rect(4,2,24,28,paper,tan);box(7,11,17,10,fog);box(10,12,12,8,rose);
        for(const y of [7,24]){
          dot(16,y,3,3,red);dot(15,y,3,3,blue);dot(15,y,2,2,paper);
          box(7,y,18,1,red);box(6,y-1,18,1,navy);box(15,y-4,1,9,ink)
        }
        rect(12,13,8,6,cream,orange);pt(16,15,red)
      },
      '落在键盘上的字模'(){
        rect(1,12,30,17,silver,iron);
        for(let j=0;j<3;j++)for(let i=0;i<5;i++){
          const x=3+i*5,y=13+j*5;
          rect(x,y,5,5,fog,silver);pt(x+2,y+1,iron)
        }
        shape(plum,[9,7,20,3,26,14,23,20,12,22,8,14]);shape(iron,[8,7,19,3,22,14,11,18]);
        line(12,10,18,8,paper,2);line(14,8,16,14,cream,2);line(12,19,21,16,silver);
        box(9,25,13,2,cream);star(6,7,paper,2)
      },
      '一个毛边的句号'(){
        box(2,3,28,26,cream);box(2,23,28,1,tan);
        dot(16,16,10,10,blue);dot(15,16,10,10,ink);dot(15,16,6,6,cream);
        for(const [x,y] of [[7,9],[10,6],[17,4],[21,7],[25,13],[25,21],[22,24],[17,26],[8,24],[4,19],[3,13],[12,10],[19,20],[10,18]]){
          box(x,y,2,2,ink);pt(x-1,y+1,iron)
        }
        box(27,23,2,1,navy);pt(17,7,iron)
      },
      // 桌子底下开出的小车和舞台手套
      '橡皮轮胎'(){
        oval(16,16,13,13,iron,ink);dot(14,15,11,12,navy);
        for(const [x,y] of [[9,5],[15,4],[22,6],[25,11],[25,17],[22,23],[16,26],[9,24],[4,19],[4,13]])line(x-1,y+1,x+1,y-1,ink,2);
        oval(14,15,8,8,fog,iron);dot(14,15,5,5,blue);
        for(const [x,y] of [[10,11],[18,11],[19,19],[9,20]])line(x,y,14,15,silver,2);
        oval(14,15,3,3,tan,brown);mark(11,10)
      },
      '一面小后视镜'(){
        rect(12,1,8,9,iron,navy);box(13,2,2,6,fog);
        rect(2,7,28,17,navy,ink);rect(4,9,24,13,sky,blue);
        poly(leaf,[5,16,11,14,17,15,22,13,26,15,26,20,5,20]);
        poly(iron,[9,20,15,14,17,14,23,20]);box(16,17,1,3,cream);
        box(6,11,4,1,cream);pt(10,12,paper);line(20,13,23,10,fog);line(22,14,25,11,paper);
        box(15,24,1,3,ink);twinkle(15,27,gold,3)
      },
      '拧上发条的小车'(){
        oval(10,6,4,4,gold,oak);oval(18,6,4,4,gold,oak);dot(10,6,1,1,brown);dot(18,6,1,1,brown);
        rect(12,7,5,8,tan,oak);shape(red,[2,25,2,15,6,12,20,12,24,18,29,19,29,25]);
        rect(6,14,8,6,aqua,teal);shape(fog,[16,14,20,14,23,19,16,19]);
        box(3,21,25,2,apricot);box(26,20,2,2,cream);
        for(const x of [8,22]){oval(x,25,4,4,navy,ink);dot(x,25,2,2,silver);pt(x,25,cream)}
      },
      '带线头的星星'(){
        night();twinkle(15,14,gold,11);path(apricot,[6,12,11,17,9,23,15,20,20,23],2);
        for(const [x,y] of [[13,10],[15,7],[17,11],[21,13],[18,17],[19,20],[15,18],[11,20],[10,14]])box(x,y,2,1,berry);
        path(rose,[20,21,25,24,25,28,18,29,13,26,6,28,3,26]);pt(4,26,cream)
      },
      '铅笔屑卷成的花'(){
        for(const [x,y] of [[16,8],[22,11],[23,18],[18,23],[11,22],[8,16],[10,10]]){
          oval(x,y,6,5,tan,red);path(cream,[x-3,y,x-2,y-2,x+2,y-3]);
          line(x+1,y+1,15,15,brown)
        }
        oval(15,15,6,6,cream,oak);path(red,[12,17,11,14,14,11,18,12,18,16,15,18,13,16,15,14,16,15]);
        pt(15,15,ink);box(24,25,4,2,ink);pt(21,28,plum)
      },
      '蓝手套上的黄点'(){
        shape(blue,[9,25,4,18,2,12,5,11,10,15,8,6,11,5,14,13,14,3,17,2,18,12,21,4,24,6,22,14,26,9,29,11,26,20,23,25]);
        poly(navy,[5,16,12,21,21,21,26,16,23,25,10,25]);line(15,4,16,12,sky);
        rect(8,23,17,6,blue,navy);box(10,25,12,1,aqua);
        dot(17,17,3,3,gold);pt(16,15,cream)
      },
      // 纸坊桥两端的车票、招牌和卷帘
      '一本厚词典'(){
        shape(navy,[4,6,21,2,28,7,28,25,10,30,4,26]);
        shape(cream,[5,7,21,3,26,7,10,11]);shape(teal,[10,10,28,6,28,25,10,29]);
        line(6,9,6,25,blue,2);line(12,11,12,27,aqua);
        shape(tan,[14,13,25,10,25,17,14,19]);line(16,15,23,13,brown);line(18,17,22,16,brown);
        line(16,24,24,22,cream);path(red,[10,6,15,8,15,11],2)
      },
      '小月牙孔'(){
        shape(sky,[3,6,28,6,28,10,24,11,22,15,24,19,28,20,28,25,3,25]);
        box(6,8,13,2,fog);box(6,21,16,1,navy);for(let i=7;i<25;i+=2)pt(20,i,navy);
        path(paper,[27,9,23,10,21,14,22,18,25,21]);digits('1',8,12,cream);
        box(12,12,5,1,blue);box(12,15,3,1,blue);star(27,15,cream,2)
      },
      '并排的两只眼睛'(){
        night();rect(2,7,28,19,sky,blue);box(5,9,21,1,paper);box(8,21,12,1,navy);
        for(const x of [10,21]){
          oval(x,15,4,4,navy,blue);dot(x,15,2,2,gold);star(x,15,paper,2);pt(x-2,13,fog)
        }
        for(let x=4;x<28;x+=3)pt(x,23,paper)
      },
      '青色玻璃纸'(){
        box(0,0,32,32,cream);dot(24,8,5,5,gold);
        for(const x of [0,6,12,21,27]){
          const y=16+x%5;box(x,y,7,17,oak);box(x,y,7,2,brown);box(x+2,y+4,2,3,apricot)
        }
        shape('#1daebaca',[3,10,21,2,30,22,10,30]);
        path(fog,[5,11,20,4,26,18]);line(10,19,14,9,aqua,2);line(13,20,17,10,cream);
        poly(teal,[23,24,26,17,29,22]);pt(12,26,paper)
      },
      '空窗框'(){
        shape(oak,[4,4,25,4,29,7,29,28,7,28,4,25]);rect(3,3,24,24,tan,brown);
        rect(6,6,18,18,fog,oak);box(7,7,15,15,sky);
        box(7,8,7,2,fog);box(17,11,5,1,paper);poly(teal,[7,21,11,17,14,20,18,18,22,20,22,22,7,22]);
        box(4,4,20,1,cream);box(5,7,1,13,oak);box(8,25,13,1,cream)
      },
      '一根红尾巴'(){
        box(0,0,32,32,iron);for(let y=2;y<32;y+=4){box(0,y,32,1,silver);box(0,y+1,32,1,navy)}
        shape(red,[31,5,25,6,23,9,16,6,10,6,4,11,2,16,6,14,5,19,9,15,8,22,14,18,19,13,23,14,26,20,31,21]);
        path(rose,[27,8,23,11,15,9,9,11,5,15]);path(berry,[23,13,15,12,11,17]);line(28,16,30,15,orange);
        line(27,21,26,28,berry,3)
      },
      '一串小钥匙'(){
        oval(16,10,9,8,silver,iron);dot(16,10,6,5,teal);mark(11,5);
        for(const [x,y,d,c] of [[9,12,-1,gold],[21,13,1,silver],[15,16,0,apricot]]){
          const u=x+5*d;
          line(x-1,y,u-1,y+11,ink,4);line(x,y,u,y+11,c,2);line(u,y+9,u+3,y+8,ink,2);
          oval(x,y,4,4,c,oak);dot(x,y,1,1,navy);box(u,y+10,4,2,c)
        }
      },
      '半根铝片'(){
        shape(iron,[3,14,25,4,28,8,27,11,30,13,27,16,29,18,8,28,6,24]);
        poly(silver,[5,15,24,6,27,8,26,11,6,22]);line(6,16,22,9,paper);line(7,21,26,12,navy);
        line(10,25,26,17,fog);path(paper,[26,5,29,8,27,11,30,13]);star(13,14,cream,2)
      },
      '栗子摊头的橘灯'(){
        night();poly('#f9af5e77',[11,12,22,12,31,28,1,28]);box(15,0,2,9,iron);
        oval(16,12,5,6,gold,orange);shape(orange,[6,11,10,7,14,5,19,5,25,11]);
        box(7,11,18,1,cream);box(13,4,6,2,brown);star(16,14,paper,2);
        for(const [x,y] of [[8,25],[15,23],[23,24],[14,27]]){oval(x,y,4,3,oak,brown);box(x-2,y-1,2,1,tan);pt(x,y-3,apricot)}
        box(3,28,26,4,plum);box(5,28,21,1,apricot)
      },
      // 黑水尺与糖纸船
      '墙上一把折尺'(){
        box(0,0,32,32,tan);
        for(let y=4;y<32;y+=8){box(0,y,32,1,oak);for(let x=y%16;x<32;x+=16)box(x,y,1,8,oak)}
        line(4,23,15,4,ink,5);line(5,24,16,5,gold,3);line(15,4,25,23,ink,5);line(16,5,26,24,cream,3);
        for(let j=0;j<6;j++){
          const y=9+3*j;
          box(15-j*2,y,j%2?1:2,1,brown);box(19+Math.floor(j*1.5),y,2,1,brown)
        }
        oval(17,6,3,3,silver,iron);pt(17,6,ink);oval(6,25,2,2,apricot,brown)
      },
      '铁栏杆上的水痕'(){
        waves(17);box(0,7,32,5,ink);box(0,8,32,2,iron);
        for(const x of [5,21]){
          rect(x,5,6,27,iron,navy);box(x+1,6,1,20,silver);oval(x+2,5,4,3,iron,navy);
          path(oak,[x,15,x+2,14,x+4,16,x+5,15],2);
          path(cream,[x,15,x+1,14,x+4,15,x+5,15]);box(x+3,17,1,4,brown)
        }
        line(0,26,11,26,aqua);line(19,28,31,28,fog);pt(13,13,paper)
      },
      '一只白搪瓷杯'(){
        rect(19,10,11,14,paper,blue);rect(21,13,6,8,sky,navy);
        oval(13,24,10,4,cream,blue);box(3,9,21,16,ink);box(4,10,19,15,paper);
        box(4,23,19,2,fog);box(19,11,4,12,silver);oval(13,9,10,4,blue,navy);
        dot(13,9,8,2,fog);box(8,18,3,1,blue);box(8,15,6,1,blue);box(8,21,6,1,blue);
        box(4,8,2,2,cream);pt(5,9,brown);pt(19,22,iron)
      },
      '小数点撑伞'(){
        digits('1',4,16,navy,2);digits('5',22,16,navy,2);
        box(15,6,2,18,ink);shape(teal,[4,14,6,9,10,6,16,5,21,6,26,9,28,14,22,13,20,15,13,13,9,15]);
        poly(aqua,[7,11,11,7,15,7,12,12]);path(pine,[11,13,15,6,20,10,21,14]);
        oval(16,23,4,4,red,berry);pt(14,22,paper);path(ink,[14,26,14,28,11,29]);path(ink,[18,26,20,28,22,27]);
        for(const [x,y] of [[3,8],[10,3],[26,6],[21,3]])line(x,y,x-1,y+2,blue)
      },
      '蓝薄荷方糖'(){
        shape(fog,[2,19,7,16,8,24,22,24,26,18,30,22,28,26,29,29,19,26,5,28]);
        shape(sky,[5,9,17,4,27,10,26,22,14,27,5,21]);shape(aqua,[5,9,17,4,27,10,14,16]);
        poly(blue,[15,17,26,11,25,22,15,26]);line(14,16,14,26,navy);
        for(const [x,y] of [[8,13],[10,18],[12,21],[9,20],[16,8],[19,9],[16,11],[19,17],[23,15],[22,21],[17,23]])pt(x,y,paper);
        path(paper,[8,9,17,6,21,8]);star(24,9,paper,2)
      },
      '冒泡的折纸船'(){
        waves(21);shape(fog,[2,16,14,20,29,14,23,24,7,25]);shape(paper,[7,18,16,8,22,17,14,20]);
        poly(aqua,[8,24,16,20,27,16,22,23]);line(16,9,15,18,blue);path(teal,[5,18,9,22,14,22]);
        for(const [x,y,r] of [[9,10,3],[5,4,2],[24,7,3],[18,28,2],[27,23,2]]){
          dot(x,y,r,r,blue);dot(x,y,r-1,r-1,aqua);pt(x-1,y-1,paper)
        }
      },
      '浅蓝波纹纸'(){
        shape(fog,[4,8,21,2,28,6,28,24,11,30,4,27]);
        for(let j=0;j<5;j++){
          const v=10+4*j;
          path(j%2?sky:aqua,[5,v,9,v-2,13,v-1,18,v-4,21,v-3,27,v-5],2)
        }
        path(paper,[6,8,11,10,11,28]);shape(sky,[21,2,27,6,21,8]);box(13,12,1,11,'#fff7d991')
      },
      '舷窗里一颗星'(){
        box(0,0,32,32,teal);for(let i=2;i<=31;i+=6)box(i,0,1,32,pine);
        oval(16,16,14,14,silver,iron);dot(16,16,10,10,ink);dot(16,16,9,9,navy);
        for(const [x,y] of [[16,4],[4,16],[16,28],[28,16],[7,8],[25,8],[7,24],[25,24]]){pt(x,y,plum);pt(x-1,y-1,paper)}
        twinkle(16,14,gold,6);box(11,21,10,1,aqua);box(14,23,5,1,sky);pt(15,12,paper)
      },
      // 馄饨摊、拟音棚和夜班车
      '蓝边瓷勺'(){
        shape(paper,[5,5,9,3,20,16,14,19,4,9]);
        line(6,8,16,19,aqua,2);line(8,5,19,16,blue);pt(8,7,navy);
        shape(blue,[13,13,19,13,26,16,29,22,27,26,23,28,17,27,13,22,11,16]);
        poly(paper,[13,15,19,14,25,17,27,22,25,25,20,26,15,23]);dot(20,20,5,4,fog);
        path(sky,[16,18,19,16,24,18]);mark(21,21)
      },
      '一只卷起的围裙角'(){
        shape(rose,[4,4,25,4,29,15,19,28,3,24]);
        for(let x=7;x<23;x+=5)line(x,5,x-1,24,'#fff5dba8',2);
        for(const y of [8,14,20])box(4,y,20,2,'#a034555c');
        path(berry,[5,5,5,21,20,25]);shape(cream,[14,27,20,16,29,13,28,20,20,28]);
        poly(tan,[19,27,22,22,28,17,27,20]);oval(25,16,5,4,paper,tan);
        path(brown,[22,17,24,14,27,15,27,17,24,17])
      },
      '竹筷撑起一把红伞'(){
        for(const x of [10,17]){
          line(x,27,x+3,7,brown,3);line(x+1,27,x+4,8,gold);
          box(x,23,4,2,red)
        }
        shape(red,[2,17,4,12,10,7,16,5,23,7,28,11,30,15,25,13,20,16,13,14,8,17]);
        poly(rose,[4,15,8,10,14,7,10,13]);poly(berry,[18,7,24,9,26,12,21,13]);
        path(apricot,[9,15,16,6,21,14]);box(15,3,2,3,brown);mark(9,10)
      },
      '铁皮月饼盒'(){
        shape(navy,[3,9,7,5,24,5,28,8,28,25,24,28,7,28,3,25]);
        shape(berry,[3,7,7,3,24,3,28,7,28,21,24,24,7,24,3,21]);
        path(gold,[5,8,8,5,23,5,26,8,26,20,23,22,8,22,5,20,5,8]);
        dot(15,13,7,7,gold);dot(18,11,5,5,berry);star(21,11,cream,2);
        box(13,18,10,1,apricot);box(19,16,6,1,rose);line(8,26,21,26,silver)
      },
      '一畦豆苗'(){
        shape(oak,[2,17,22,11,30,22,10,29]);line(7,22,25,16,tan);line(12,27,27,22,brown);
        for(const [x,y] of [[7,17],[13,15],[19,13],[25,16],[10,24],[16,22],[22,20]]){
          line(x,y,x,y-6,pine,2);
          dot(x-2,y-6,2,1,pine);dot(x+2,y-7,2,2,leaf);pt(x+3,y-8,lime);
          box(x,y,3,1,brown)
        }
      },
      '旧海绵耳罩'(){
        path(ink,[3,18,3,10,9,4,15,2,22,4,27,10,27,18],3);
        path(iron,[4,18,4,11,10,5,16,3,23,5,28,11,28,18]);
        for(const x of [9,23]){
          oval(x,20,7,9,plum,ink);dot(x,20,4,6,iron);dot(x,20,3,5,ink);
          for(const [u,v] of [[-3,-5],[1,-7],[4,3],[-2,6],[-4,1]])box(x+u,20+v,2,1,oak)
        }
        box(6,14,3,2,apricot);pt(25,25,tan)
      },
      '前挡风玻璃'(){
        box(0,0,32,32,ink);shape(navy,[5,4,25,4,30,25,1,25]);
        for(const x of [5,10,20,24]){box(x,13-x%3,3,9,plum);box(x+1,14,1,2,gold)}
        poly(iron,[4,24,15,15,17,15,26,24]);box(15,20,2,3,cream);
        for(let x=7;x<26;x+=4)line(x,7,x-3,11,sky);
        path(ink,[25,24,16,15,8,16],2);line(4,17,21,12,silver);box(13,5,6,3,iron);
        oval(9,30,7,5,plum,navy);box(21,26,5,2,red)
      },
      '红色小灯'(){
        night();poly('#ee596952',[7,12,24,12,32,25,0,25]);box(0,25,32,7,plum);
        rect(5,9,22,13,berry,ink);rect(7,10,18,9,red,berry);box(8,11,15,2,rose);
        box(10,13,12,3,orange);box(12,13,8,2,gold);box(15,21,3,5,ink);
        rect(9,24,15,4,iron,navy);path(silver,[22,25,27,26,28,30]);star(8,11,cream,2)
      },
      '熨平的坐垫套'(){
        rect(9,2,14,6,teal,pine);rect(6,6,20,19,navy,ink);
        rect(8,6,16,15,cream,tan);for(let i=10;i<24;i+=4)box(i,7,1,13,aqua);
        shape(cream,[8,20,24,20,29,26,27,29,4,29,2,26]);
        for(let x=8;x<=25;x+=4)line(x,21,x+(x<15?-2:2),26,aqua);
        path(teal,[3,26,7,27,24,27,28,26]);star(21,10,paper,2)
      },
      // 周三棋摊和街角网吧
      '还没上漆的木马'(){
        shape(tan,[6,24,12,16,10,12,4,14,7,8,14,5,18,2,18,7,25,11,29,15,28,20,23,20,17,16,15,23]);
        poly(oak,[7,12,10,8,15,6,12,12,14,16,9,23,7,23,12,16,10,11]);
        path(cream,[12,11,16,8,20,9,23,12]);box(19,12,2,2,ink);pt(26,16,ink);box(13,11,2,5,apricot);
        line(22,18,26,18,brown);rect(6,22,17,5,tan,oak);rect(3,25,23,4,oak,brown);box(7,26,11,1,tan)
      },
      '两个小板凳'(){
        for(const [x,y,c] of [[3,7,oak],[14,16,orange]]){
          rect(x+1,y+3,4,10,c,brown);rect(x+11,y+3,4,10,c,brown);
          line(x+3,y+9,x+11,y+9,brown,2);rect(x,y,16,5,tan,c);
          box(x+2,y+1,10,1,cream);pt(x+2,y+2,brown);pt(x+12,y+2,brown)
        }
      },
      '抵住门的半块砖'(){
        box(0,22,32,10,tan);box(1,0,30,22,navy);poly(gold,[23,12,28,9,31,29,11,29]);
        shape(teal,[5,0,24,4,24,26,5,21]);path(pine,[8,1,8,19,20,22,20,4]);
        oval(20,13,2,2,gold,brown);shape(berry,[14,23,21,20,27,21,25,23,29,25,29,28,16,29]);
        poly(orange,[15,23,21,21,26,21,25,24,17,26]);box(20,26,5,1,red);pt(28,23,oak);pt(13,28,brown)
      },
      '蓝布雨棚'(){
        rect(5,4,22,25,plum,navy);rect(7,8,18,20,blue,teal);
        box(8,13,7,12,aqua);box(17,13,6,12,gold);box(8,20,15,2,plum);
        shape(blue,[2,14,6,4,25,4,30,14,28,17,24,15,20,17,16,15,12,17,8,15,4,17]);
        for(const x of [7,13,19,24])line(x,5,x+(x<16?-3:2),13,sky,2);
        box(5,12,22,1,fog);for(const x of [2,27,30])line(x,18,x-1,22,aqua)
      },
      '一枚回车键'(){
        shape(iron,[3,5,27,5,29,9,29,26,11,26,10,17,3,17]);
        shape(cream,[4,5,26,5,26,22,11,22,11,15,4,15]);
        path(tan,[5,14,12,14,12,21,25,21]);path(navy,[21,8,21,14,14,14],2);
        path(navy,[16,11,13,14,16,17],2);line(27,24,28,23,navy)
      },
      '交回去的铜钥匙'(){
        cord(brown,[23,9,27,6,26,2,19,1,17,5]);rect(5,3,11,8,cream,tan);
        box(7,6,5,1,navy);pt(13,5,red);
        shape(oak,[4,28,4,24,17,11,21,15,7,29]);line(6,25,19,12,gold,2);
        shape(tan,[8,21,14,24,11,27,5,24]);line(9,22,12,24,cream);
        oval(22,11,7,7,gold,oak);dot(23,10,3,3,brown);dot(23,10,2,2,'#c3bbef');mark(18,7)
      },
      '一团棉纱'(){
        path(ink,[16,24,20,28,26,27,29,23],2);path(paper,[16,25,20,29,27,28,30,24]);
        oval(14,15,11,11,paper,silver);
        for(let i=0;i<3;i++){
          path(iron,[6+i*4,11-i*2,12+i*4,15-i*2,19+i*2,21-i*2]);
          path(silver,[5+i,18+i*2,10+i*2,15+i*2,16+i*2,11+i*2])
        }
        path(fog,[5,12,11,7,16,5]);line(11,24,19,18,silver);box(27,24,3,1,cream)
      },
      '手写收货单'(){
        rect(5,4,22,26,oak,brown);rect(7,6,18,21,paper,tan);rect(11,2,10,6,iron,navy);box(13,3,6,1,silver);
        for(let j=0;j<3;j++){
          const y=10+j*4;box(9,y,14,1,silver);path(blue,[9,y+2,11,y+1,13,y+3,15,y+2,18,y+2]);
          path(red,[20,y+2,21,y+3,23,y+1])
        }
        path(navy,[13,24,16,21,17,24,20,23,23,23]);pt(11,24,red)
      },
      '第一本上机证'(){
        rect(6,3,21,26,blue,navy);box(8,4,2,23,aqua);box(11,4,1,24,navy);
        rect(13,7,11,9,silver,iron);box(14,8,9,6,navy);box(15,9,7,4,sky);pt(17,10,paper);
        box(17,16,3,2,ink);box(15,18,7,1,cream);
        for(let x=13;x<24;x+=4){box(x,21,3,3,gold);pt(x+1,22,blue)}
        box(14,26,8,1,sky);box(23,24,3,5,red)
      },
      '漏勺边的小孔'(){
        line(13,13,24,2,ink,6);line(14,14,25,3,silver,4);line(15,13,25,3,paper,2);
        oval(12,19,11,10,silver,iron);dot(11,18,8,7,fog);
        for(const [x,y] of [[8,13],[13,13],[5,17],[10,17],[15,17],[19,20],[7,22],[12,22],[15,25]]){
          box(x,y,2,2,navy);pt(x+1,y+2,paper)
        }
        mark(18,14);pt(24,4,ink)
      },
      '两双筷子'(){
        rect(4,19,24,5,rose,berry);box(5,20,22,1,cream);
        for(const x of [5,10,18,23]){
          line(x,3,x+2,28,ink,3);line(x+1,4,x+3,28,tan);
          line(x+1,4,x+1,10,x<15?red:blue,2);box(x+1,7,2,1,cream)
        }
      },
      '菜单背面'(){
        rect(5,3,22,26,cream,oak);box(7,4,18,2,red);box(8,7,8,1,brown);
        for(const x of [11,21]){
          rect(x-3,11,7,6,aqua,blue);box(x-1,10,3,1,navy);box(x-2,13,2,1,paper);
          path(ink,[x-3,21,x-1,24,x+2,24,x+4,21,x-3,21]);box(x-2,22,5,1,orange);
          line(x,20,x+2,18,iron)
        }
        line(9,26,22,26,brown);shape(tan,[21,28,26,23,26,28])
      }
    }
  }
  const known=new Set(Object.keys(pictures({}))),extras=new Map();
  // 屋主资料里的年份生成底纹，后来搬来的街坊在各自的帖子旁登记头像。
  Q.portrait=(title,draw)=>{
    if(!title||known.has(title)||typeof draw!=='function')throw new Error('请检查头像图名和画法 '+title);
    extras.set(title,draw);known.add(title)
  };
  function parts(label){
    const found=/^(\d{4})\s+(.+)$/.exec(label);
    return found?{year:found[1],title:found[2]}:{year:'',title:label}
  }
  function draw(c){
    const {year,title}=parts(c.dataset.pawPic),g=art(c,32,32),{box,pt,star}=g;
    // 早期小图用斜纹和套色，后来的几轮分别换上方格、薄荷色和星点。
    const age=year<=2009?0:year<=2015?1:year<=2020?2:3;
    const [field,mid,lit]=[
      ['#96c3eb','#83afdb','#d9f8ff'],['#ffcf91','#f4b578','#ffebbc'],
      ['#9ad8c8','#7bc7ba','#cdf6de'],['#c3bbef','#b4a5de','#fff0ec']
    ][age];
    box(0,0,32,32,field);
    if(age===0)for(let i=-32;i<32;i+=6)g.line(i,0,i+31,31,mid);
    if(age===1)for(let i=0;i<32;i+=8){box(i,0,1,32,mid);box(0,i,32,1,mid);pt(i,i,lit)}
    if(age===2)for(let i=0;i<32;i+=4)for(let j=0;j<32;j+=4){pt(i,j,mid);pt(i+1,j,lit)}
    if(age===3){box(0,23,32,9,mid);star(4,6,lit,2);star(28,13,lit,1);star(24,27,lit,2)}
    for(const [x,y] of [[4,3],[6,5],[27,4],[25,2],[3,27],[28,27]])pt(x,y,lit);
    if(extras.has(title))extras.get(title)(g);else pictures(g)[title]?.()
  }
  const labels=name=>Array.isArray(Q.people[name]?.avatars)?Q.people[name].avatars.filter(t=>typeof t==='string'):[];
  const image=label=>'<canvas width="32" height="32" data-paw-pic="'+Q.esc(label)+'" aria-hidden="true"></canvas>';
  const item=(label,i)=>{
    const {year,title}=parts(label);
    if(!known.has(title))return '<div class="paw-text">'+Q.esc(label)+'</div>';
    return '<button type="button" class="paw-card" data-act="pawShow" data-val="'+i+'" aria-expanded="false" aria-label="放大 '+Q.esc(label)+'">'+
      '<span class="paw-photo">'+image(label)+'</span><time>'+year+'</time><span class="paw-caption">'+Q.esc(title)+'</span></button>'
  };
  Q.paintPortrait=(c,label)=>{c.dataset.pawPic=label;draw(c);return c};
  Q.portraitShelf=name=>{
    const rows=labels(name);
    if(!rows.some(t=>known.has(parts(t).title)))return rows.map(t=>'<p>'+Q.esc(t)+'</p>').join('');
    return '<section class="paw-shelf" data-paw-name="'+Q.esc(name)+'" aria-label="'+Q.esc(name)+'的头像沿革">'+
      '<div class="paw-head"><b>历年头像</b><span>点图放大　·　左右键翻看</span></div>'+
      '<div class="paw-rail">'+rows.map(item).join('')+'</div>'+
      '<div class="paw-focus" hidden></div>'+
      '<div class="paw-foot">旧站有公用头像，几家都能选同一张。</div></section>'
  };
  const cards=root=>[...root.querySelectorAll('[data-act="pawShow"]')];
  function show(root,idx,move){
    const list=cards(root),selected=list.find(b=>Number(b.dataset.val)===idx);
    if(!selected)return;
    const panel=root.querySelector('.paw-focus'),text=selected.querySelector('canvas').dataset.pawPic;
    const {year,title}=parts(text);
    for(const b of list)b.setAttribute('aria-expanded',String(b===selected));
    if(panel.hidden){
      const arrows=list.length>1?
        '<button type="button" data-act="pawPrev">← 上一张</button><button type="button" data-act="pawNext">下一张 →</button>':'';
      panel.innerHTML='<div class="paw-big">'+image(text)+'</div><div class="paw-side">'+
       '<div class="paw-read" role="status" aria-atomic="true"><time></time><span></span><b></b></div>'+
       '<div class="paw-controls">'+arrows+'<button type="button" data-act="pawFold">收起</button></div></div>';
      panel.hidden=false
    }
    const canvas=panel.querySelector('canvas');
    panel.querySelector('time').textContent=year+' 年';
    panel.querySelector('.paw-read span').textContent='第 '+(list.indexOf(selected)+1)+' / '+list.length+' 张';
    panel.querySelector('b').textContent=title;
    canvas.dataset.pawPic=text;draw(canvas);
      Q.pawHistory?.(panel,root.dataset.pawName,year);
    if(move)panel.querySelector('[data-act="pawNext"],[data-act="pawFold"]').focus({preventScroll:true});
    panel.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  function fold(root){
    const panel=root.querySelector('.paw-focus');
    const current=root.querySelector('[data-act="pawShow"][aria-expanded="true"]');
    panel.hidden=true;panel.replaceChildren();
    if(current){current.setAttribute('aria-expanded','false');current.focus()}
  }
  function step(root,way){
    const list=cards(root),here=list.findIndex(b=>b.getAttribute('aria-expanded')==='true');
    const start=here<0?Math.max(0,list.indexOf(document.activeElement)):here;
    const index=way==='Home'?0:way==='End'?list.length-1:(start+way+list.length)%list.length;
    if(list[index])show(root,Number(list[index].dataset.val),here<0||list.includes(document.activeElement))
  }
  function keydown(e){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const root=e.currentTarget;
    if(e.key==='Escape'){
      if(root.querySelector('.paw-focus').hidden)return;
      fold(root)
    }else if(e.key==='ArrowLeft'||e.key==='ArrowRight')step(root,e.key==='ArrowLeft'?-1:1);
    else if(e.key==='Home'||e.key==='End')step(root,e.key);
    else return;
    e.preventDefault();e.stopPropagation()
  }
  Q.modules.push({
    hydrate(el){
      for(const root of el.querySelectorAll('.paw-shelf')){
        for(const c of root.querySelectorAll('canvas[data-paw-pic]'))draw(c);
        root.onkeydown=keydown
      }
    },
    action(key,val,button){
      if(!key.startsWith('paw'))return false;
      const root=button?.closest('.paw-shelf');
      if(!root)return false;
      switch(key){
        case 'pawShow':if(button.getAttribute('aria-expanded')==='true')fold(root);else show(root,Number(val),true);break;
        case 'pawPrev':step(root,-1);break;
        case 'pawNext':step(root,1);break;
        case 'pawFold':fold(root);break;
        default:return false
      }
      return true
    }
  })
})();
