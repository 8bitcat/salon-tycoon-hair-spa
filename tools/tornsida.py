# Tornsidan med före och efter: python tools/tornsida.py "<versionstext>"  (bilderna ur tools/out/omritning)
import os, sys
from PIL import Image
U='tools/out/omritning/'; M='D:/GamesProjects/kontrolltorn/app/rapporter/salon-tycoon-hair-spa-omritning/'; os.makedirs(M+'b',exist_ok=True)
D=[('salong','Salongen',[('start','Första dagen'),('tidig','Nivå 2: kön och två rum'),('topp','Nivå 5: receptionen, klippstudion och tvätten'),('rad2','Färgbaren, naglarna, sminket och massagen'),('slut-topp','Nivå 10: guldmöblerna'),('slut-2','Nivå 10: smink, massage, bastu och pool'),('slut-3','Nivå 10: bastu, pool, hudvård och frukostbar'),('sjo','Bryggan vid sjön'),('tomt','Marken där salongen kan byggas ut'),('kvall','Kvällen')]),
('rutor','Menyerna',[('spegel','Spegelstunden'),('stilar','Stilboken'),('rum-lada','Ett rum'),('bygg','Bygg'),('personal','Personal'),('pynt','Dekorationer'),('uppdrag','Uppdrag'),('butik','Butiken'),('meny','Menyn')]),
('ark','Allt på nära håll',[('ark-folk','Figurerna: elva frisyrer i fyra riktningar'),('ark-por','Porträtten i spegeln'),('ark-rum','Alla rum och möbler'),('ark-ikon','Ikonerna, ramarna, dekorationerna och gatan')]),
('ikon','Appikonen',[('ikon','Appikonen')])]
h=''; n=0
for i,t,L in D:
    h+=f'<section id="{i}"><h2>{t} <span>{len(L)} vyer</span></h2>'
    for k,r in L:
        n+=1
        for v in('fore','efter'):
            b=Image.open(f'{U}{k}-{v}.png').convert('RGB')
            if k=='ark-folk': b=b.crop((0,0,900,680))
            if k=='ark-por': b=b.crop((0,0,1500,370))
            if k=='ark-rum': b=b.crop((0,0,1390,870))
            b.save(f'{M}b/{k}-{v}.jpg',quality=88)
        st=' style="grid-template-columns:1fr"' if i=='ark' else ''
        h+=f'<h3>{r}</h3><div class="par"{st}><figure><img loading="lazy" src="b/{k}-fore.jpg" alt="Före: {r}"><figcaption>Före</figcaption></figure><figure><img loading="lazy" src="b/{k}-efter.jpg" alt="Efter: {r}"><figcaption class="e">Efter</figcaption></figure></div>'
    h+='</section>'
css=open('D:/GamesProjects/kontrolltorn/app/rapporter/hotel-tycoon-pixel-resort-omritning/index.html',encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
nav=' '.join(f'<a href="#{i}">{t}</a>' for i,t,_ in D)
open(M+'index.html','w',encoding='utf-8').write(f'<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Salon Tycoon: Hair &amp; Spa – omritningen, före och efter</title><style>{css}</style></head><body><header><h1>Salon Tycoon: Hair &amp; Spa – omritningen</h1><p>{n} vyer, före och efter. Allt är omritat i spelets egen stil: kunderna och personalen, porträtten i spegeln, alla elva rum med möbler, receptionen, gatan, sjön, 25 dekorationer, alla ikoner, menyernas ramar och appikonen.</p><p>{sys.argv[1]}</p></header><nav>{nav}</nav><main>{h}</main></body></html>')
print(n,'vyer')
