"""六幕共用状态。与真实桌面共用正式文件，浏览器数据均为临时。"""
from play import game, Player

def preferences_and_migration():
    with game(story=True) as p:
        assert p.evaluate('typeof Q.compactReading')=='function'
        assert p.evaluate("""() => {
          const x = newState();
          delete x.river.flags.preferences;
          x.river.mode = 'classic'; x.river.scene='';
          x.clues.path=true;
          const a=unpack(JSON.stringify(x));
          return a.river.flags.returnedPhoto===true && a.river.flags.confirmPreferences===true &&
              !a.story.sawTransfer && !a.story.returnNote && !a.clues.l62Operator;
        }""")
        assert p.evaluate("""() => {
          const x = newState(); x.clues.path=true; x.river.scene='';
          const a=unpack(JSON.stringify(x));
          return !a.river.flags.returnedPhoto && !a.river.flags.confirmPreferences;
        }""")
        assert p.evaluate("""() => {
          const x = newState(); x.story.sawTransfer='yes';
          try { unpack(JSON.stringify(x)); return false } catch { return true }
        }""")

if __name__=='__main__':
    preferences_and_migration()
    print('core preferences + old saves OK')
