import os
import json
import time
import requests
from typing import Dict, List, Tuple
from generate_micro_key import generate_activation_key, get_expiry_date_token, DEFAULT_VALIDITY_DAYS, ACCESS_CONFIG

BOT_TOKENS = [
    'PASTE_NEW_TOKEN_HERE_1',
    'PASTE_NEW_TOKEN_HERE_2',
    'PASTE_NEW_TOKEN_HERE_3',
]

USERS_FILE = 'premium_users.json'
RESULTS_FILE = 'micro_premium_broadcast_results.json'
DEFAULT_ACCESS_TYPE = 'combo'
SEND_DELAY_SECONDS = 0.12
PER_BOT_DELAY_SECONDS = 0.08

MESSAGE_TEMPLATE = """Здравствуйте!

Мы обновили систему доступа в Micro 2 Quiz.

Ваш персональный ключ активации:
<code>{key}</code>

Тип доступа:
<code>{access_label}</code>

Пожалуйста, активируйте доступ до:
<code>{expires_token}</code>

После успешной активации доступ сохранится на этом устройстве навсегда.

Ваш Telegram ID: <code>{user_id}</code>
"""


def load_users(path: str) -> List[Dict]:
    if not os.path.exists(path):
        raise FileNotFoundError(f'Файл не найден: {path}')
    _, ext = os.path.splitext(path.lower())
    if ext == '.txt':
        users = []
        with open(path, 'r', encoding='utf-8') as f:
            for line in f:
                s = line.strip()
                if s.isdigit():
                    users.append({'user_id': int(s), 'access': DEFAULT_ACCESS_TYPE})
        return users

    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    raw_items = []
    if isinstance(data, list):
        raw_items = data
    elif isinstance(data, dict):
        for key in ('premium_users', 'users', 'ids'):
            if isinstance(data.get(key), list):
                raw_items = data[key]
                break

    users = []
    for item in raw_items:
        if isinstance(item, int):
            users.append({'user_id': item, 'access': DEFAULT_ACCESS_TYPE})
            continue
        if isinstance(item, str) and item.isdigit():
            users.append({'user_id': int(item), 'access': DEFAULT_ACCESS_TYPE})
            continue
        if isinstance(item, dict):
            user_id = None
            for key in ('id', 'user_id', 'telegram_id', 'tg_id'):
                value = item.get(key)
                if isinstance(value, int):
                    user_id = value
                    break
                if isinstance(value, str) and value.isdigit():
                    user_id = int(value)
                    break
            if user_id is None:
                continue
            access = str(item.get('access') or item.get('scope') or DEFAULT_ACCESS_TYPE).strip().lower()
            if access not in ACCESS_CONFIG:
                access = DEFAULT_ACCESS_TYPE
            users.append({'user_id': user_id, 'access': access})
    return users


def send_message(bot_token: str, chat_id: int, text: str) -> Tuple[bool, Dict]:
    url = f'https://api.telegram.org/bot{bot_token}/sendMessage'
    payload = {'chat_id': chat_id, 'text': text, 'parse_mode': 'HTML', 'disable_web_page_preview': True}
    try:
        response = requests.post(url, json=payload, timeout=25)
        try:
            data = response.json()
        except Exception:
            data = {'ok': False, 'description': f'HTTP {response.status_code}: {response.text[:300]}'}
        return response.ok and data.get('ok', False), data
    except Exception as e:
        return False, {'ok': False, 'description': str(e)}


def send_via_all_bots(bot_tokens: List[str], chat_id: int, text: str) -> Tuple[bool, List[Dict]]:
    per_bot_results = []
    at_least_one_ok = False
    for idx, token in enumerate(bot_tokens):
        ok, data = send_message(token, chat_id, text)
        per_bot_results.append({'bot_index': idx, 'ok': ok, 'response': data})
        if ok:
            at_least_one_ok = True
        time.sleep(PER_BOT_DELAY_SECONDS)
    return at_least_one_ok, per_bot_results


def main():
    users = load_users(USERS_FILE)
    if not users:
        print('Не найдено ни одного user_id.')
        return

    expires_token = get_expiry_date_token(DEFAULT_VALIDITY_DAYS)
    results = {'expires_token_tashkent': expires_token, 'total_users': len(users), 'sent': [], 'failed': []}
    print(f'Найдено пользователей: {len(users)}')
    print(f'Ключи действуют до: {expires_token}')

    for i, user in enumerate(users, start=1):
        user_id = int(user['user_id'])
        access = user.get('access', DEFAULT_ACCESS_TYPE)
        try:
            key = generate_activation_key(user_id=user_id, access_type=access, expires_token=expires_token)
        except Exception as e:
            entry = {'user_id': user_id, 'access': access, 'error': f'Ошибка генерации ключа: {str(e)}'}
            results['failed'].append(entry)
            print(f'[{i}/{len(users)}] FAIL KEY -> {user_id} | {e}')
            continue

        access_label = ACCESS_CONFIG[access]['label']
        text = MESSAGE_TEMPLATE.format(key=key, user_id=user_id, expires_token=expires_token, access_label=access_label)
        ok, per_bot_results = send_via_all_bots(BOT_TOKENS, user_id, text)
        payload = {'user_id': user_id, 'access': access, 'key': key, 'per_bot_results': per_bot_results}
        if ok:
            results['sent'].append(payload)
            success_bots = [str(item['bot_index'] + 1) for item in per_bot_results if item['ok']]
            print(f'[{i}/{len(users)}] OK -> {user_id} ({access}) через ботов: {", ".join(success_bots)}')
        else:
            results['failed'].append(payload)
            print(f'[{i}/{len(users)}] FAIL SEND -> {user_id} ({access})')
        time.sleep(SEND_DELAY_SECONDS)

    with open(RESULTS_FILE, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print('\nГотово.')
    print(f"Успешно: {len(results['sent'])}")
    print(f"Ошибок:  {len(results['failed'])}")
    print(f'Лог сохранён в: {RESULTS_FILE}')


if __name__ == '__main__':
    main()
