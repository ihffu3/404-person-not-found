"""现场需要可行走、复原图要随调查成果改变。"""
from play import game
import sys
def check(p,keys):
    return p.evaluate("""ids=>{
    const w=QCWorld;
    return (ids.length?ids:Object.keys(w.streets)).map(k=>{
      const art=w.scenery[k],L=art.layout,m=w.floor(L);
      const pts={...L.approach,spawn:L.spawn};
      for(const [j,a] of Object.entries(pts)){
        if(!m.clear(a))throw Error(k+' 落点在障碍中 '+j+' '+a)
        for(const [n,b] of Object.entries(pts))
          if(!m.straight(a,b)&&!m.path(a,b).length)throw Error(k+' '+j+'→'+n)
      }
      for(const [j,a] of Object.entries(L.spots))if(!pts[j]||a[0]<0||a[0]>480||a[1]<0||a[1]>270)throw Error(k+' '+j)
      // 热区统一按左、上、右、下两角填写，避免误写成宽高后物件只有标记可点。
      if(k==='classroom')w.flags().seatMode=true;
      w.enter(k);
      const items=w.maps[k].spots(S.river).map(item=>({...item,at:item.at||L.spots[item.id]}));
      if(k==='classroom'&&items.length!==18)throw Error('夜校没有列齐十四台电脑');
      for(const item of items){
        const bounds=w.hitBounds(k,L,item);
        if(!bounds)throw Error(k+' '+item.id+' 缺物件热区');
        const [x,y,right,bottom]=bounds;
        if(!(x>=0&&y>=0&&right<=480&&bottom<=270&&x<right&&y<bottom))throw Error(k+' '+item.id+' 热区越界 '+bounds);
        if(w.hitSpot(k,L,items,item.at)!==item)throw Error(k+' '+item.id+' 物件标记被相邻热区覆盖');
        const center=[(x+right)/2,(y+bottom)/2];
        if(w.hitSpot(k,L,items,center)!==item)throw Error(k+' '+item.id+' 热区中心不可达 '+center)
      }
      const full=w.stillFrame(k);
      if(!full||full.width!==480||full.height!==270)throw Error(k+' 无场景');
      const c=full.getContext('2d'),pix=c.getImageData(0,0,480,270).data;
      const palette=new Set(new Uint32Array(pix.buffer)).size
      if(palette<60)throw Error(k+' 未绘制');
      return k+' '+(Object.keys(pts).length-1)+'处, '+palette+'色';
    })}""",keys)
if __name__=='__main__':
    with game(1280,720,story=True) as p:
        print(check(p,sys.argv[1:]))
