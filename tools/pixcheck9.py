from PIL import Image
hero = Image.open(r"C:\Users\Obl1Que\Desktop\site\screenshots\13-desktop-hero.png").convert("RGB")
# speech box CSS 870..1216 x 150..202 -> px 1740..2432 x 300..404
print("speech top-left corner (CSS 873,153):", hero.getpixel((1746, 306)))
print("speech top-left +10 (CSS 885,162):", hero.getpixel((1770, 324)))
print("speech center (CSS 1043,176):", hero.getpixel((2086, 352)))
print("hero bg left (CSS 300,153):", hero.getpixel((600, 306)))

full = Image.open(r"C:\Users\Obl1Que\Desktop\site\screenshots\13-desktop-full.png").convert("RGB")
w, h = full.size
print("full size:", w, h)
# uni band CSS y 5659..5723 -> px 11318..11446; полоса логотипов
colored = 0; white = 0; total = 0
for y in range(11324, 11442, 6):
    for x in range(200, w - 200, 6):
        r, g, b = full.getpixel((x, y)); total += 1
        if max(r, g, b) - min(r, g, b) > 40: colored += 1
        if r > 235 and g > 235 and b > 235: white += 1
print("uni band sample: total", total, "colored", colored, "white-ish", white)
# заголовок ленты (CSS ~5620) белый текст на тёмном — проверим средний цвет области
print("band bg sample (CSS 100,5690):", full.getpixel((200, 11380)))