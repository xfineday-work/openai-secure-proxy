import os
import functions_framework
from google.cloud import secretmanager
from openai import OpenAI
import json

# --- 설정 정보 ---
# ⚠️ 1. YOUR_GOOGLE_CLOUD_PROJECT_ID를 실제 프로젝트 ID로 변경하세요.
PROJECT_ID = "nia-2025" 
# ⚠️ 2. Secret Manager에 저장한 보안 비밀 이름으로 변경하세요.
SECRET_ID = "OPENAI_API_KEY_TEMP" 
# --- ---

def get_secret(project_id, secret_id):
    """Secret Manager에서 OpenAI API 키 값을 안전하게 가져옵니다."""
    try:
        client = secretmanager.SecretManagerServiceClient()
        # 최신 버전의 보안 비밀 경로를 지정
        name = f"projects/{project_id}/secrets/{secret_id}/versions/latest"
        response = client.access_secret_version(request={"name": name})
        return response.payload.data.decode("UTF-8")
    except Exception as e:
        # 키를 가져오는 데 실패하면 예외 발생
        raise ConnectionError(f"Secret Manager 접근 실패: {e}")

@functions_framework.http
def openai_proxy(request):
    """
    HTTP 요청을 받아 Secret Manager에서 키를 가져와 OpenAI API를 호출하는 프록시 함수.
    """
    # CORS 헤더 설정 (API Gateway를 사용하더라도 테스트를 위해 기본 설정)
    cors_headers = {'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*'}
    
    # Preflight 요청 (CORS) 처리
    if request.method == 'OPTIONS':
        headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '3600'
        }
        return ('', 204, headers)

    try:
        # 1. Secret Manager에서 OpenAI API 키 가져오기
        openai_key = get_secret(PROJECT_ID, SECRET_ID)
        
        # 2. OpenAI 클라이언트 초기화 (가져온 키 사용)
        client = OpenAI(api_key=openai_key)
        
        # 3. 클라이언트 요청 데이터 파싱
        request_json = request.get_json(silent=True)
        # 요청 본문에서 'prompt' 필드를 기대
        user_prompt = request_json.get("prompt")
        
        if not user_prompt:
             return (json.dumps({"error": "요청 본문에 'prompt' 필드가 필요합니다."}), 400, cors_headers)

        # 4. OpenAI API 호출 (예시로 gpt-3.5-turbo 사용)
        completion = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "user", "content": user_prompt}
            ]
        )
        
        # 5. 응답 결과 정리 및 반환
        response_text = completion.choices[0].message.content
        
        return (json.dumps({"response": response_text}), 200, cors_headers)
    
    except ConnectionError as e:
        print(f"Secret Manager 오류: {e}")
        return (json.dumps({"error": f"서버 설정 오류: {e}"}), 500, cors_headers)
    
    except Exception as e:
        print(f"OpenAI 또는 서버 내부 오류: {e}")
        return (json.dumps({"error": f"API 처리 중 오류 발생: {e}"}), 500, cors_headers)