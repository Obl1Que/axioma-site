import json, difflib
orig = json.load(open(r"C:\Users\Obl1Que\Desktop\site\tools\content-baseline-orig.json", encoding="utf-8"))["text"]
cur = open(r"C:\Users\Obl1Que\Desktop\site\tools\current-text.txt", encoding="utf-8").read()
sm = difflib.SequenceMatcher(None, orig, cur, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag != "equal":
        print("###", tag.upper())
        print("  OLD:", repr(orig[i1:i2]))
        print("  NEW:", repr(cur[j1:j2]))
print("ratio", round(sm.ratio(), 4))