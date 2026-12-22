# Ljud i Salon Tycoon: Hair & Spa

Effekterna och musiken är gjorda med vår lokala AI på grafikkortet: **Stable Audio Open 1.0** för effekterna och **ACE-Step v1 3.5B** för musiken. Inget är köpt, stock eller från molnet.

Varje effekt genererades i tre varianter och varje låt i två. Den bästa valdes på mått (ingen tystnad, rätt längd, inga klipp, sömmen i slingan). Effekterna är trimmade, jämnade till ungefär samma ljudstyrka och kodade som mono AAC 96 kbit/s; musiken är stereo AAC 128 kbit/s, klippt där ackorden och takten liknar början och korsövertonad, så att den går att loopa. Inga toppar över -1 dBFS.

`manifest.json` listar filerna (relativa sökvägar).

## Musik (music/)

| Fil | Längd | Prompt |
|---|---|---|
| music/salong.m4a | 85.7 s (slinga) | instrumental, original melody, no vocals, video game soundtrack for a cozy pixel art beauty salon and spa tycoon game, high quality, relaxed sunny bossa nova, 112 bpm, nylon string guitar comping, soft shaker and rim click, warm upright bass, light vibraphone melody with a playful flute answer, elegant, cheerful and cozy, seamless loop, D major |
| music/spa.m4a | 66.9 s (slinga) | instrumental, original melody, no vocals, video game soundtrack for a cozy pixel art beauty salon and spa tycoon game, high quality, calm lounge jazz for a warm spa, 76 bpm, mellow electric piano chords, soft brushed drums, warm double bass, slow celesta and harp melody, airy pads, soothing, dreamy and warm, seamless loop, B flat major |

## Effekter (sfx/)

| Fil | Längd | Prompt |
|---|---|---|
| sfx/klocka.m4a | 1.30 s | A small brass reception desk bell tapped once, one bright clear ding with a short ring, close up foley, isolated |
| sfx/dorr.m4a | 1.30 s | A little shop door bell jingling softly twice as a door opens, cozy salon, close up foley, isolated |
| sfx/pling.m4a | 0.69 s | A single soft notification ping, one bright clear glockenspiel note with a short gentle ring, cute mobile game, isolated |
| sfx/oj.m4a | 0.17 s | A tiny sad oh no blip, two short soft descending chiptune bloops, cute and harmless, not a voice, cozy video game, isolated |
| sfx/sax.m4a | 0.13 s | Hairdresser scissors snipping hair, three quick crisp metallic snips, close up foley, isolated |
| sfx/fon.m4a | 1.60 s | A hair dryer switched on for a moment, soft warm air blowing and switching off, short, close up foley, isolated |
| sfx/vatten.m4a | 1.11 s | Gentle warm water splashing from a small shower head into a salon wash basin, short, close up foley, isolated |
| sfx/bubblor.m4a | 1.38 s | Soft bubbles bubbling and popping in a warm hot tub, playful and light, short, close up foley, isolated |
| sfx/anga.m4a | 1.91 s | Water poured on hot sauna stones, a soft sizzling hiss of steam fading out, short, close up foley |
| sfx/fniss.m4a | 0.67 s | A woman giggling happily and softly, one short cheerful cute giggle, close up |
| sfx/bygg.m4a | 0.39 s | Placing a padded leather armchair on a wooden floor: a soft thud followed by a small wooden knock, short, cheerful, close up foley, isolated |
| sfx/avtack.m4a | 1.33 s | A silk curtain pulled away with a quick soft whoosh followed by a bright magical glockenspiel sparkle, video game reveal, isolated |
| sfx/mynt.m4a | 0.60 s | A single gold coin picked up with a bright metallic clink and short jingle, close up foley |
| sfx/kassa.m4a | 1.20 s | A vintage brass cash register ringing: a bright bell ding, the drawer sliding open with coins jingling, close up foley |
| sfx/kop.m4a | 0.90 s | Short happy purchase chime, two bright rising vibraphone notes with a light coin sparkle, cheerful, video game, isolated |
| sfx/gava.m4a | 1.13 s | A small gift box being opened: paper rustle and a bright magical glockenspiel sparkle rising, present unwrapped, video game, isolated |
| sfx/klick.m4a | 0.15 s | A single soft short tap, a fingertip clicking a small rounded cosmetics jar lid, crisp tiny click, close up, isolated |
| sfx/fanfar.m4a | 1.89 s | Short cheerful level up jingle, bright vibraphone, nylon guitar and soft brass playing a quick rising happy bossa melody ending on a major chord, video game |

Skripten ligger i `tools/ljud/` (se `tools/ljud/README.md`).
