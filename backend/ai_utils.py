import openai

openai.api_key = "YOUR_OPENAI_KEY"

def analyze_transcript(text, language):
    prompt = f"""
    From the following transcript, extract:
    - Main Keywords
    - Key Points
    - Context
    - Summary
    - Description
    - Flow Steps

    Language: {language}

    Transcript:
    {text}

    Return clearly with headings.
    """

    res = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )

    return res.choices[0].message.content
