import datetime
import os
import requests

def send_sms(phone_number, message):
    """
    Sends an SMS using Arkesel API.
    Falls back to a simulated log if the API key is missing or fails.
    """
    api_key = os.getenv("ARKESEL_API_KEY")
    sender_id = os.getenv("ARKESEL_SENDER_ID", "USTED")

    if not api_key:
        print("\n⚠️ Arkesel API Key not found. Using simulated SMS.\n")
        _log_sms(phone_number, message, "Simulated (No API Key)")
        return {"status": "simulated"}

    url = "https://sms.arkesel.com/api/v2/sms/send"
    headers = {
        "api-key": api_key,
        "Content-Type": "application/json"
    }
    payload = {
        "sender": sender_id,
        "message": message,
        "recipients": [phone_number]
    }

    try:
        response = requests.post(url, json=payload, headers=headers)
        data = response.json()
        
        if response.status_code == 200 and data.get("status") == "success":
            print(f"\n✅ REAL SMS SENT via Arkesel! ID: {data['data']['id']}\n")
            _log_sms(phone_number, message, f"Sent (ID: {data['data']['id']})")
            return {"status": "success"}
        else:
            print(f"\n❌ Arkesel Error: {data}. Falling back to log.\n")
            _log_sms(phone_number, message, f"Failed: {data}")
            return {"status": "failed"}
            
    except Exception as e:
        print(f"\n❌ Connection Error: {e}. Falling back to log.\n")
        _log_sms(phone_number, message, f"Failed: {e}")
        return {"status": "failed"}

def _log_sms(phone_number, message, status="Sent"):
    """Helper to print and save the SMS to a text file as proof."""
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_entry = f"[{timestamp}] {status} | TO: {phone_number} | MSG: {message}\n"
    
    print("="*60)
    print("🚀 EXTERNAL SERVICE TRIGGERED: ARKESEL SMS")
    print(log_entry.strip())
    print("="*60 + "\n")
    
    with open("sms_logs.txt", "a") as f:
        f.write(log_entry)