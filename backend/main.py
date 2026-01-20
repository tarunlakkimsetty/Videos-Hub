from fastapi import FastAPI
from pydantic import BaseModel
import whisper, requests, uuid, os
from audio_utils import extract_audio
from ai_utils import analyze_transcript

app = FastAPI()
model = whisper.load_model("base")

class VideoRequest(BaseModel):
    videoUrl: str

@app.post("/analyze")
def analyze_video(req: VideoRequest):
    video_name = f"{uuid.uuid4()}.mp4"
    audio_name = f"{uuid.uuid4()}.wav"

    video_data = requests.get(req.videoUrl).content
    with open(video_name, "wb") as f:
        f.write(video_data)

    extract_audio(video_name, audio_name)

    result = model.transcribe(audio_name)
    transcript = result["text"]

    os.remove(video_name)
    os.remove(audio_name)

    return {
        "en": analyze_transcript(transcript, "English"),
        "te": analyze_transcript(transcript, "Telugu"),
        "hi": analyze_transcript(transcript, "Hindi")
    }
