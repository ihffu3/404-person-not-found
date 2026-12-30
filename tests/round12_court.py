"""公园全景的角色要能站进球场，近景仍可看清毽子。检查三个年代的剪影和可点区。"""
from play import game,Player
from river import spot
from dawn_residents import go


def bodies(p):
    return p.evaluate("""()=>{
      const w=QCWorld, j=w.flags().courtHour??2, a=w.stillFrame('court');
      const copy=document.createElement('canvas');copy.width=a.width;copy.height=a.height;
      const c=copy.getContext('2d');c.drawImage(w.courtArt.backdrop(j),0,0);
      w.courtArt.wind(w.ink(c,62),0,j);
      const base=c.getImageData(0,0,480,270).data,pic=a.getContext('2d').getImageData(0,0,480,270).data;
      return ['jzi','player'].map((id,i)=>{
        const x=i?350:110,ys=[],xs=[];
        // 画面右边分牌止于 x=314，统计人物时从分牌右侧起算。
        for(let y=70;y<=190;y++)for(let u=i?316:x-43;u<x+57;u++){
          const k=4*(y*480+u);
          if(pic[k]!==base[k]||pic[k+1]!==base[k+1]||pic[k+2]!==base[k+2]){ys.push(y);xs.push(u)}
        }
        const box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
        const [px,py]=w.scenery.court.layout.spots[id];
        return [box[3]-box[1]+1,ys.length,box,px>=box[0]&&px<=box[2]&&py>=box[1]&&py<=box[3]]
      })
    }""")


def check(t):
    p=t.p;go(p,'court')
    looks=set()
    for i in range(3):
        if i:spot(p,'power')
        both=bodies(p)
        assert all(41<=height<=64 and area>600 and located for height,area,box,located in both),both
        looks.add(p.evaluate("QCWorld.stillFrame('court').toDataURL()"))
        print('PASS',i,both,flush=True)
    assert len(looks)==3
    box=p.locator('#rvScene').bounding_box()
    for u,v,who in [(348,143,'梨核儿'),(110,144,'毛线背心')]:
        p.mouse.click(box['x']+box['width']*u/480,box['y']+box['height']*v/270)
        p.locator('#rvPanel:visible').wait_for()
        assert who in p.inner_text('#rvPanel')
        p.keyboard.press('Escape')
    assert p.evaluate("checkState(S)")


if __name__=='__main__':
    with game(1366,768,reduced_motion='reduce') as p:check(Player(p))
