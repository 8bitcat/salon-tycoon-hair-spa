"""Salon Tycoon: Hair & Spa: promptarna till effekterna (Stable Audio Open). Används av gen_st_sfx.py och st_valj.py."""
NEG_SFX = "low quality, music, melody, speech, voice, talking, singing, distorted, muffled, noise hiss, reverb tail"
NEG_MUS = "low quality, speech, voice, talking, singing, vocals, choir, distorted, muffled, out of tune"
NEG_FOLEY = "low quality, music, melody, speech, voice, talking, singing, distorted, muffled"
# vrålet och «ooh» ÄR röster: inget speech/voice i negativlistan
NEG_DJUR = "low quality, music, melody, singing, words, distorted, muffled, noise hiss, scary, horror"
NEG_ROST = "low quality, music, melody, singing, distorted, muffled, noise hiss, scream, crying, crowd"
NEG_MAGI = "low quality, speech, voice, talking, singing, vocals, distorted, muffled, scary, horror, dark"

# namn: (prompt, sekunder att generera, negativ)
LJUD = {
    # ---- receptionen ----
    "klocka": ("A small brass reception desk bell tapped once, one bright clear ding with a short ring, close up foley, isolated", 2, NEG_FOLEY),
    "dorr": ("A little shop door bell jingling softly twice as a door opens, cozy salon, close up foley, isolated", 2, NEG_FOLEY),
    "pling": ("A single soft notification ping, one bright clear glockenspiel note with a short gentle ring, cute mobile game, isolated", 2, NEG_MUS),
    "oj": ("A tiny sad oh no blip, two short soft descending chiptune bloops, cute and harmless, not a voice, cozy video game, isolated", 1, NEG_MUS),
    # ---- behandlingarna ----
    "sax": ("Hairdresser scissors snipping hair, three quick crisp metallic snips, close up foley, isolated", 1, NEG_FOLEY),
    "fon": ("A hair dryer switched on for a moment, soft warm air blowing and switching off, short, close up foley, isolated", 2, NEG_FOLEY),
    "vatten": ("Gentle warm water splashing from a small shower head into a salon wash basin, short, close up foley, isolated", 2, NEG_FOLEY),
    "bubblor": ("Soft bubbles bubbling and popping in a warm hot tub, playful and light, short, close up foley, isolated", 2, NEG_FOLEY),
    "anga": ("Water poured on hot sauna stones, a soft sizzling hiss of steam fading out, short, close up foley", 3, NEG_FOLEY),
    "fniss": ("A woman giggling happily and softly, one short cheerful cute giggle, close up", 1, NEG_ROST),
    # ---- bygget ----
    "bygg": ("Placing a padded leather armchair on a wooden floor: a soft thud followed by a small wooden knock, short, cheerful, close up foley, isolated", 2, NEG_FOLEY),
    "avtack": ("A silk curtain pulled away with a quick soft whoosh followed by a bright magical glockenspiel sparkle, video game reveal, isolated", 2, NEG_MAGI),
    # ---- pengarna ----
    "mynt": ("A single gold coin picked up with a bright metallic clink and short jingle, close up foley", 1, NEG_FOLEY),
    "kassa": ("A vintage brass cash register ringing: a bright bell ding, the drawer sliding open with coins jingling, close up foley", 2, NEG_FOLEY),
    "kop": ("Short happy purchase chime, two bright rising vibraphone notes with a light coin sparkle, cheerful, video game, isolated", 2, NEG_MUS),
    "gava": ("A small gift box being opened: paper rustle and a bright magical glockenspiel sparkle rising, present unwrapped, video game, isolated", 2, NEG_MAGI),
    "klick": ("A single soft short tap, a fingertip clicking a small rounded cosmetics jar lid, crisp tiny click, close up, isolated", 1, NEG_SFX),
    # ---- nivåer ----
    "fanfar": ("Short cheerful level up jingle, bright vibraphone, nylon guitar and soft brass playing a quick rising happy bossa melody ending on a major chord, video game", 3, NEG_MUS),
}
