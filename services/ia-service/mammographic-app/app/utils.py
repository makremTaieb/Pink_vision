from PIL import Image
from io import BytesIO

def load_image_from_upload(data: bytes) -> Image.Image:
    img = Image.open(BytesIO(data))
    img.load()
    return img
