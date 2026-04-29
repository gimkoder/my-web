from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from google import genai
from dotenv import load_dotenv
import os
import requests

# 환경 변수 로드
load_dotenv()

app = Flask(__name__, static_folder="static", template_folder="templates")
CORS(app)

# 🔑 Gemini API
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY가 설정되지 않았습니다.")

client = genai.Client(api_key=api_key)

# =========================
# ✅ 페이지 라우트
# =========================

@app.route("/")
def home():
    return render_template("page3.html")  # 메인 페이지

@app.route("/chat-page")
def chat_page():
    return render_template("page2.html")  # 채팅 페이지

@app.route("/api_page2")
def api_page2():
    return render_template("api_page2.html")



# =========================
# ✅ Gemini 채팅 API
# =========================

@app.route("/chat", methods=["POST"])
def chat_api():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "요청 데이터가 없습니다."}), 400

        user_input = data.get("message", "").strip()

        if not user_input:
            return jsonify({"error": "메시지가 비어 있습니다."}), 400

        print("🟢 사용자 입력:", user_input)  # 디버깅

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=user_input
        )

        # 🔥 안전 처리
        reply_text = getattr(response, "text", None)

        if not reply_text:
            reply_text = "응답 없음"

        print("🟢 Gemini 응답:", reply_text)  # 디버깅

        return jsonify({"reply": reply_text})

    except Exception as e:
        print("🔴 오류 발생:", str(e))  # 서버 로그용
        return jsonify({
            "error": f"Gemini 오류: {str(e)}"
        }), 500


# =========================
# ✅ 공공 API (충전소 검색)
# =========================

@app.route("/search")
def search():
    rgnNm = request.args.get("rgnNm")

    url = "https://apis.data.go.kr/B552584/pbnstFstChrgrChgcpcyInfo/getYrMnChgcpcyInfo"

    params = {
        "serviceKey": "d9aa484c57e698743e16da97452b8956546161b99b685fbe06ea503ca6c1869d",
        "pageNo": "1",
        "numOfRows": "100",
        "returnType": "JSON",
        "rgnNm": rgnNm
    }

    response = requests.get(url, params=params)

    if response.status_code == 200:
        return jsonify(response.json())
    else:
        return jsonify({"error": "API 요청 실패"}), 500


# =========================

if __name__ == "__main__":
    app.run(debug=True)