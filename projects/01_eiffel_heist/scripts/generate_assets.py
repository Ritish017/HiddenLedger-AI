import os
from io import BytesIO
from PIL import Image
from google import genai
from google.genai import types

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "public", "assets")
os.makedirs(ASSETS_DIR, exist_ok=True)

client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))
MODEL = "gemini-2.5-flash-image"

ASSETS = [
    (
        "plate_eiffel_1925.png",
        "Vintage 1925 Paris archival photograph mixed with dramatic retro documentary art direction, towering Eiffel Tower rising out of golden-amber morning mist above cobblestone Parisian streets, warm sepia and deep crimson sunset shadows, subtle film grain, moody cinematic chiaroscuro, NO TEXT, no words, no letters, no watermark",
        "9:16",
    ),
    (
        "plate_lustig_portrait.png",
        "Photorealistic 1920s vintage studio portrait of a charming mysterious European con man in his 30s wearing a tailored charcoal pinstripe suit, silk tie, and fedora hat, holding a brown leather briefcase, dramatic overhead tungsten spotlight against a deep dark charcoal backdrop, subtle halftone film grain, NO TEXT, no words, no letters",
        "3:4",
    ),
    (
        "plate_hotel_desk.png",
        "Top-down overhead view of an opulent 1920s Parisian walnut wood desk under a warm brass desk lamp, vintage fountain pen, red wax seal stamp, rolled Eiffel Tower architectural blueprint, and antique pocket watch resting on the wood grain, rich editorial documentary photography, NO TEXT, no readable words",
        "9:16",
    ),
    (
        "plate_cash_train.png",
        "Dramatic 1920s noir scene at a misty European train station at night, an open vintage brown leather suitcase overflowing with stacks of old French banknotes beside a steaming dark locomotive, cool midnight teal mist contrasted with warm amber station lantern glow, cinematic film grain, NO TEXT, no words",
        "9:16",
    ),
    (
        "plate_newspaper_desk.png",
        "Overhead 3/4 angled editorial photography of a vintage 1925 aged cream newspaper resting on a dark walnut wooden desk beside a brass magnifying glass and antique spectacles, dramatic warm overhead spotlight cone casting soft shadows, shallow depth of field, NO readable text or legible letters, blurred antique print lines only",
        "9:16",
    ),
]


def generate_all():
    for filename, prompt, aspect in ASSETS:
        out_path = os.path.join(ASSETS_DIR, filename)
        if os.path.exists(out_path) and os.path.getsize(out_path) > 10_000:
            print(f"Skipping existing {filename}")
            continue
        print(f"Generating {filename} ({aspect})...")
        try:
            resp = client.models.generate_content(
                model=MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_modalities=["IMAGE"],
                    image_config=types.ImageConfig(aspect_ratio=aspect),
                ),
            )
            saved = False
            for part in resp.candidates[0].content.parts:
                if part.inline_data is not None:
                    img = Image.open(BytesIO(part.inline_data.data))
                    img.save(out_path)
                    print(f"  Saved {out_path} ({img.size})")
                    saved = True
                    break
            if not saved:
                print(f"  WARNING: No image returned for {filename}")
        except Exception as exc:
            print(f"  ERROR generating {filename}: {exc}")


if __name__ == "__main__":
    generate_all()
