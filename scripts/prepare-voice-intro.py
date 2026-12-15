"""Generate the owner's Hindi introduction; requires edge-tts, only at authoring time.

Run from the repository root: python scripts/prepare-voice-intro.py
The website itself uses a local MP3 and makes no text-to-speech service requests.
"""

import asyncio
import hashlib
import json
from pathlib import Path

import edge_tts


async def main():
    root = Path(__file__).resolve().parent.parent
    content = json.loads((root / "src/content/voice-intro.json").read_text(encoding="utf-8"))
    # The heart is a visual decoration; all spoken words remain the owner's copy.
    text = "\n\n".join(content["paragraphs"]).replace("❤️", "").strip()
    target = root / "public/voice"
    target.mkdir(parents=True, exist_ok=True)
    temporary = target / "intro-generating.mp3"
    communicate = edge_tts.Communicate(
        text,
        content["voice"],
        rate=content["rate"],
        pitch=content.get("pitch", "+0Hz"),
        volume=content.get("volume", "+0%"),
    )
    await communicate.save(str(temporary))
    data = temporary.read_bytes()
    if len(data) < 10000:
        raise RuntimeError("The generated voice file is unexpectedly small.")
    digest = hashlib.sha256(data).hexdigest()[:12]
    filename = f"priya-hindi-intro.{digest}.mp3"
    temporary.replace(target / filename)
    manifest = {
        "src": f"/voice/{filename}",
        "bytes": len(data),
        "language": content["language"],
        "voice": content["voice"],
        "rate": content["rate"],
        "pitch": content.get("pitch", "+0Hz"),
        "volume": content.get("volume", "+0%"),
        "scriptSha256": hashlib.sha256(text.encode("utf-8")).hexdigest(),
    }
    (root / "src/content/voice-audio.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(json.dumps(manifest, ensure_ascii=True))


if __name__ == "__main__":
    asyncio.run(main())
