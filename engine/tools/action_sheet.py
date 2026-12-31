"""Label review stills outside the picture. Compare three moments per clip."""
import json, sys, subprocess
from pathlib import Path
from itertools import combinations
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from scipy.fft import dctn

root, dest = map(Path, sys.argv[1:3])
ids = sys.argv[3:]
sheet = Image.new('RGB',(1304,2010),'#152336')
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype('arialbd.ttf',23)
except OSError:
    font = ImageFont.load_default()

def phash(file):
    with Image.open(file) as im:
        f = dctn(np.asarray(im.convert('L').resize((32,32),Image.Resampling.LANCZOS)),norm='ortho')[:8,:8].flatten()
        return int(''.join('1' if v>np.median(f[1:]) else '0' for v in f),2)

def hashes(folder,i):
    return [phash(folder/'frames'/f'f{i*150+n:04}.jpg') for n in (21,75,129)]

data = {}
for i,name in enumerate(ids):
    file = dest/(name+'.mp4')
    info = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,duration,nb_frames','-of','json',file]))['streams']
    assert {s['codec_type'] for s in info} == {'video','audio'} and all(abs(float(s['duration'])-5)<.06 for s in info), (name,info)
    assert int(next(s for s in info if s['codec_type']=='video')['nb_frames'])==150
    x,y = 8+i%2*648,8+i//2*400
    with Image.open(root/'out'/f'scene{i}.jpg') as im:
        sheet.paste(im.resize((640,360),Image.Resampling.LANCZOS),(x,y))
    draw.text((x+6,y+365),name,fill='#ffdb91',font=font)
    data[name]=hashes(root,i)
    assert len(set(data[name]))>1, name
sheet.save(dest/'sheet.jpg',quality=93)
sheet.resize((652,1005)).save(dest/'preview.jpg',quality=90)
(dest/'hashes.json').write_text(json.dumps(data,indent=2))
batch=int(dest.name.split('-')[-1])
if batch%5==0:
    all_hashes={}
    for n in range(1,batch+1):
        all_hashes.update(json.loads((dest.parent/f'action-{n:02}'/'hashes.json').read_text()))
    for i,row in enumerate(json.loads(Path('engine/web/actions.json').read_text(encoding='utf8'))[:24]):
        folder=Path('.cache')/f'action-{1+i//6}'
        if (folder/'frames'/'f0021.jpg').exists():
            all_hashes[row['id']]=hashes(folder,i%6)
    pairs=sorted((sum((x^y).bit_count() for x,y in zip(all_hashes[a],all_hashes[b]))/3,a,b) for a,b in combinations(all_hashes,2))
    result={'clips':len(all_hashes),'pairs':len(pairs),'mean_hamming_threshold':10,'review':[p for p in pairs if p[0]<=10],'closest':pairs[:10]}
    print(result)
    (dest/'comparison.json').write_text(json.dumps(result,indent=2))
