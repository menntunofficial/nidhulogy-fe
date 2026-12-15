"""Per-page social share cards (1200x630) for nidhulogy.in.
Usage: python3 og_cards.py <repo_dir> <font_dir>
Writes <repo>/public/og/<page>.jpg and replaces public/og-image.jpg with the home card.
"""
import io, math, sys, os
import cairosvg
from PIL import Image, ImageDraw, ImageFilter, ImageFont

REPO, FONTS = sys.argv[1], sys.argv[2]
W, H = 1200, 630
PLUM, INK, PINK, GOLD, MUTED = (19, 10, 23), (247, 238, 242), (245, 198, 214), (232, 180, 160), (205, 187, 198)

def font(name, size, wght=None):
    f = ImageFont.truetype(os.path.join(FONTS, name), size)
    if wght is not None:
        try:
            axes = f.get_variation_axes()
            vals = []
            for a in axes:
                tag = a.get('name', b'')
                tag = tag.decode() if isinstance(tag, bytes) else str(tag)
                vals.append(wght if tag.lower().startswith('weight') else a['default'])
            f.set_variation_by_axes(vals)
        except Exception:
            pass
    return f

PAGES = [
    ('home', 'travel/denim-dress-mountain-smile', 'Nidhi Dubey', 'Model · Creator · Biology teacher', 'brand collabs open ♡', 'nidhulogy.in', 'pink'),
    ('portfolio', 'travel/snow-peaks-rock', 'Portfolio', 'Beauty, festive, street style and the mountains', 'a few of my favourites', 'nidhulogy.in/portfolio', 'lilac'),
    ('about', 'travel/kedarnath-beanie-smile', 'About Nidhi', 'Model and creator who teaches biology', "hi, it's me!", 'nidhulogy.in/about', 'peach'),
    ('collaborate', 'ethnic/red-anarkali-car-sunglasses', 'Work with Nidhi', 'Modeling, ad shoots, Instagram and YouTube campaigns', 'we reply within 48 hours', 'nidhulogy.in/collaborate', 'pink'),
    ('contact', 'lifestyle/chai-cafe-pink', 'Book a collab', 'Tell us about your brand and your idea', "let's talk over chai", 'nidhulogy.in/contact', 'peach'),
    ('notes', 'western/pink-maxi-arch', 'Leave Nidhi a little note', 'Anonymous notes, photos and videos from her fans', 'she reads every one ♡', 'nidhulogy.in/notes', 'lilac'),
    ('treat', 'lifestyle/pink-coord-chai-balcony', 'Buy Nidhi a chai', 'Send her a little treat over UPI', 'totally optional ♡', 'nidhulogy.in/treat', 'peach'),
]
TAPE = {'pink': (245, 168, 196, 200), 'lilac': (196, 176, 242, 200), 'peach': (255, 190, 160, 200)}

def background():
    bg = Image.new('RGB', (W, H), PLUM)
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse((-200, -260, 520, 380), fill=(201, 182, 242, 70))
    g.ellipse((640, 300, 1400, 900), fill=(232, 150, 170, 60))
    glow = glow.resize((W // 4, H // 4)).filter(ImageFilter.GaussianBlur(18)).resize((W, H), Image.BICUBIC)
    bg.paste(glow, (0, 0), glow)
    return bg.convert('RGBA')

def polaroid(path, caption, tape, tilt):
    photo = Image.open(path).convert('RGB')
    pw, ph = 330, 412
    r = max(pw / photo.width, ph / photo.height)
    photo = photo.resize((math.ceil(photo.width * r), math.ceil(photo.height * r)), Image.LANCZOS)
    left = (photo.width - pw) // 2
    top = int((photo.height - ph) * 0.3)
    photo = photo.crop((left, top, left + pw, top + ph))
    pad, cap_h = 16, 74
    card = Image.new('RGBA', (pw + pad * 2, ph + pad + cap_h), (246, 238, 233, 255))
    card.paste(photo, (pad, pad))
    d = ImageDraw.Draw(card)
    f = font('Caveat.ttf', 38, 600)
    tw = d.textlength(caption, font=f)
    d.text(((card.width - tw) / 2, ph + pad + 14), caption, font=f, fill=(59, 24, 56))
    # washi tape
    t = Image.new('RGBA', (130, 36), TAPE[tape])
    canvas = Image.new('RGBA', (card.width + 80, card.height + 80), (0, 0, 0, 0))
    canvas.paste(card, (40, 40))
    t = t.rotate(-5, expand=True, resample=Image.BICUBIC)
    canvas.alpha_composite(t, ((canvas.width - t.width) // 2, 22))
    canvas = canvas.rotate(tilt, expand=True, resample=Image.BICUBIC)
    shadow = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    shadow.putalpha(canvas.getchannel('A').point(lambda a: 130 if a > 0 else 0))
    shadow = shadow.filter(ImageFilter.GaussianBlur(22))
    out = Image.new('RGBA', (canvas.width + 40, canvas.height + 60), (0, 0, 0, 0))
    out.alpha_composite(shadow, (20, 44))
    out.alpha_composite(canvas, (20, 20))
    return out

def draw_heart(d, cx, cy, r, fill):
    d.ellipse((cx - r * 1.05, cy - r * 0.95, cx + r * 0.05, cy + r * 0.15), fill=fill)
    d.ellipse((cx - r * 0.05, cy - r * 0.95, cx + r * 1.05, cy + r * 0.15), fill=fill)
    d.polygon([(cx - r * 1.0, cy - r * 0.2), (cx + r * 1.0, cy - r * 0.2), (cx, cy + r * 1.1)], fill=fill)

def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    return lines

def logo(h):
    svg = open(os.path.join(REPO, 'public/brand/logo-horizontal-white.svg'), 'rb').read()
    png = cairosvg.svg2png(bytestring=svg, output_height=h)
    return Image.open(io.BytesIO(png)).convert('RGBA')

def card(page, img, title, sub, hand, url, tape):
    bg = background()
    d = ImageDraw.Draw(bg)
    lg = logo(46)
    bg.alpha_composite(lg, (72, 64))
    # title: shrink to fit two lines max
    size = 92
    while True:
        tf = font('Fraunces.ttf', size, 500)
        lines = wrap(d, title, tf, 640)
        if len(lines) <= 2 or size <= 60: break
        size -= 6
    y = 196 if len(lines) == 1 else 168
    for i, line in enumerate(lines):
        d.text((72, y + i * size * 1.08), line, font=tf, fill=INK)
    y += len(lines) * size * 1.08 + 18
    # pink underline flourish
    d.line([(76, y), (300, y - 4)], fill=PINK, width=4)
    sf = font('Manrope.ttf', 30, 500)
    for i, line in enumerate(wrap(d, sub, sf, 600)[:2]):
        d.text((72, y + 26 + i * 42), line, font=sf, fill=MUTED)
    # url pill
    uf = font('Manrope.ttf', 24, 700)
    uw = d.textlength(url, font=uf)
    d.rounded_rectangle((72, 520, 72 + uw + 44, 572), radius=26, fill=(245, 198, 214))
    d.text((94, 531), url, font=uf, fill=(42, 18, 48))
    # handwritten aside
    hf = font('Caveat.ttf', 40, 600)
    heart = hand.endswith('♡')
    htxt = hand.replace(' ♡', '')
    hx = 72 + uw + 70
    d.text((hx, 524), htxt, font=hf, fill=GOLD)
    if heart:
        draw_heart(d, hx + d.textlength(htxt, font=hf) + 22, 552, 11, (217, 87, 142))
    # polaroid on the right
    src = os.path.join(REPO, 'public/images', img + '--portrait.webp')
    pol = polaroid(src, hand.replace(' ♡', '') if len(hand) < 22 else 'nidhulogy', tape, -5 if page != 'notes' else 4)
    scale = 560 / pol.height
    pol = pol.resize((int(pol.width * scale), int(pol.height * scale)), Image.LANCZOS)
    bg.alpha_composite(pol, (W - pol.width - 36, (H - pol.height) // 2 + 6))
    # sparkles
    for (x, yy, s) in [(760, 70, 16), (1150, 560, 11), (700, 470, 9)]:
        d.polygon([(x, yy - s), (x + s * 0.28, yy - s * 0.28), (x + s, yy), (x + s * 0.28, yy + s * 0.28), (x, yy + s), (x - s * 0.28, yy + s * 0.28), (x - s, yy), (x - s * 0.28, yy - s * 0.28)], fill=PINK)
    return bg.convert('RGB')

os.makedirs(os.path.join(REPO, 'public/og'), exist_ok=True)
for p in PAGES:
    im = card(*p)
    out = os.path.join(REPO, 'public/og', p[0] + '.jpg')
    im.save(out, quality=84, optimize=False, progressive=True)
    print(p[0], os.path.getsize(out) // 1024, 'KB')
    if p[0] == 'home':
        im.save(os.path.join(REPO, 'public/og-image.jpg'), quality=84, progressive=True)
