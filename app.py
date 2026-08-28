from flask import Flask, render_template, request, jsonify
from deep_translator import GoogleTranslator

app = Flask(__name__)

LANGUAGES = {
    "English": "en", "Hindi": "hi", "Marathi": "mr", "Gujarati": "gu",
    "Bengali": "bn", "Tamil": "ta", "Telugu": "te", "Kannada": "kn",
    "Malayalam": "ml", "Punjabi": "pa", "Urdu": "ur", "French": "fr",
    "German": "de", "Spanish": "es", "Italian": "it", "Japanese": "ja",
    "Korean": "ko", "Chinese": "zh-CN", "Arabic": "ar", "Portuguese": "pt"
}

@app.route("/")
def home():
    return render_template("index.html", languages=LANGUAGES)

@app.route("/translate", methods=["POST"])
def translate():
    data = request.get_json()
    text = (data.get("text") or "").strip()
    target = data.get("target")

    if not text:
        return jsonify({"error": "Please enter some text."}), 400
    if target not in LANGUAGES:
        return jsonify({"error": "Invalid target language."}), 400

    try:
        translated = GoogleTranslator(source="auto", target=LANGUAGES[target]).translate(text)
        return jsonify({"translation": translated})
    except Exception as e:
        return jsonify({"error": "Translation failed. Check your internet connection and try again."}), 500

if __name__ == "__main__":
    app.run(debug=True)
