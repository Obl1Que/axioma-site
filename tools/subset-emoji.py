import sys
sys.path.insert(0, r"C:\Users\Obl1Que\AppData\Local\Temp\pyft")
from fontTools.ttLib import TTFont
from fontTools import subset

CODES = [
    0x1F44B, 0x1F64B, 0x1F4DA, 0x1F4B0, 0x1F468, 0x1F469, 0x1F467, 0x1F466, 0x200D, 0x1F9D1,
    0x1F1E8, 0x1F1F3, 0x1F4AC, 0x2753, 0x1F4E9, 0x1F558, 0x1F30D, 0x1F381, 0x2764, 0x26A0,
    0x2705, 0x1F393, 0x1F4BC, 0x1F9E9, 0x1F4CA, 0x1F680, 0x1F4A1, 0x2B50, 0x2728, 0xFE0F
]

font = TTFont(r"C:\Users\Obl1Que\AppData\Local\Temp\Twemoji.Mozilla.ttf")
options = subset.Options()
options.flavor = "woff2"
options.layout_features = ["*"]
options.name_IDs = ["*"]
options.name_languages = ["*"]
options.notdef_glyph = True
options.notdef_outline = True
options.recalc_bounds = True
options.recalc_timestamp = False
options.drop_tables = []

subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=CODES)
subsetter.subset(font)
font.flavor = "woff2"
font.save(r"C:\Users\Obl1Que\Desktop\site\fonts\emoji-subset.woff2")
print("saved, glyphs:", len(font.getGlyphOrder()))