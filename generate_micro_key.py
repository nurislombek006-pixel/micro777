import os
import base64
import shutil
import subprocess
import tempfile
from datetime import datetime, timezone, timedelta
from typing import Optional

ENV_FILE = '.env'
PRIVATE_KEY_ENV_NAME = 'PREMIUM_ACTIVATION_PRIVATE_KEY_PEM'
TASHKENT_TZ = timezone(timedelta(hours=5))
DEFAULT_VALIDITY_DAYS = 30
PAYLOAD_VERSION = 'micro-v2'

ACCESS_CONFIG = {
    'combo': {'prefix': 'MXC1', 'nonce': 'C1', 'label': 'Оба раздела'},
    'micro': {'prefix': 'MXM1', 'nonce': 'M1', 'label': 'Только микроэкономика 2'},
    'marketing': {'prefix': 'MXK1', 'nonce': 'K1', 'label': 'Только маркетинг'},
}


def b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode('ascii').rstrip('=')


def load_env_file(env_path: str) -> dict:
    data = {}
    if not os.path.exists(env_path):
        return data
    with open(env_path, 'r', encoding='utf-8') as fh:
        for raw_line in fh:
            line = raw_line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            key, value = line.split('=', 1)
            data[key.strip()] = value.strip().strip('"').strip("'")
    return data


def load_private_key_pem() -> bytes:
    env_data = load_env_file(ENV_FILE)
    raw_pem = os.getenv(PRIVATE_KEY_ENV_NAME, '').strip() or env_data.get(PRIVATE_KEY_ENV_NAME, '').strip()
    if not raw_pem:
        raise SystemExit(f'В файле {ENV_FILE} не найдено значение {PRIVATE_KEY_ENV_NAME}')
    return raw_pem.replace('\\n', '\n').encode('utf-8')


def get_expiry_date_token(days: int = DEFAULT_VALIDITY_DAYS) -> str:
    return (datetime.now(TASHKENT_TZ) + timedelta(days=days)).strftime('%Y%m%d')


def read_asn1_length(data: bytes, index: int) -> tuple[int, int]:
    if index >= len(data):
        raise ValueError('Некорректная DER-подпись: отсутствует длина')
    first = data[index]
    index += 1
    if first < 0x80:
        return first, index
    count = first & 0x7F
    if count == 0 or index + count > len(data):
        raise ValueError('Некорректная DER-подпись: повреждённая длина')
    value = 0
    for byte in data[index:index + count]:
        value = (value << 8) | byte
    return value, index + count


def read_asn1_integer(data: bytes, index: int) -> tuple[int, int]:
    if index >= len(data) or data[index] != 0x02:
        raise ValueError('Некорректная DER-подпись: ожидался INTEGER')
    index += 1
    length, index = read_asn1_length(data, index)
    end = index + length
    if end > len(data):
        raise ValueError('Некорректная DER-подпись: INTEGER выходит за границы')
    chunk = data[index:end]
    if not chunk:
        raise ValueError('Некорректная DER-подпись: пустой INTEGER')
    return int.from_bytes(chunk, 'big', signed=False), end


def der_to_raw_ecdsa_signature(der_signature: bytes, size: int = 32) -> bytes:
    if not der_signature or der_signature[0] != 0x30:
        raise ValueError('Некорректная DER-подпись: ожидался SEQUENCE')
    seq_len, index = read_asn1_length(der_signature, 1)
    end = index + seq_len
    if end != len(der_signature):
        raise ValueError('Некорректная DER-подпись: неверная длина SEQUENCE')
    r, index = read_asn1_integer(der_signature, index)
    s, index = read_asn1_integer(der_signature, index)
    if index != end:
        raise ValueError('Некорректная DER-подпись: лишние байты в конце')
    return r.to_bytes(size, 'big') + s.to_bytes(size, 'big')


def find_openssl_binary() -> str:
    path = shutil.which('openssl')
    if path:
        return path
    prefix = os.environ.get('PREFIX', '').strip()
    if prefix:
        candidate = os.path.join(prefix, 'bin', 'openssl')
        if os.path.exists(candidate):
            return candidate
    for candidate in ['/data/data/com.termux/files/usr/bin/openssl', '/usr/bin/openssl', '/bin/openssl']:
        if os.path.exists(candidate):
            return candidate
    raise SystemExit('Не найден openssl. В Termux обычно помогает: pkg install openssl-tool')


def sign_payload_with_openssl(payload: bytes, private_key_pem: bytes) -> bytes:
    key_path = None
    openssl_bin = find_openssl_binary()
    try:
        with tempfile.NamedTemporaryFile('wb', delete=False) as key_file:
            key_file.write(private_key_pem)
            key_path = key_file.name
        result = subprocess.run([openssl_bin, 'dgst', '-sha256', '-sign', key_path], input=payload, capture_output=True, check=False)
    finally:
        if key_path:
            try:
                os.remove(key_path)
            except Exception:
                pass
    if result.returncode != 0:
        stderr = (result.stderr or b'').decode('utf-8', errors='replace').strip()
        raise SystemExit(f'OpenSSL не смог подписать payload: {stderr or "неизвестная ошибка"}')
    return result.stdout


def normalize_access_type(value: str) -> str:
    normalized = str(value or '').strip().lower()
    if normalized not in ACCESS_CONFIG:
        raise ValueError('Допустимые access-типы: combo, micro, marketing')
    return normalized


def generate_activation_key(user_id: int, access_type: str = 'combo', expires_token: Optional[str] = None, nonce: Optional[str] = None) -> str:
    access_type = normalize_access_type(access_type)
    user_id_str = ''.join(ch for ch in str(user_id) if ch.isdigit())
    if not user_id_str:
        raise ValueError('Некорректный Telegram ID')
    if not expires_token:
        expires_token = get_expiry_date_token(DEFAULT_VALIDITY_DAYS)
    config = ACCESS_CONFIG[access_type]
    effective_nonce = ''.join(ch for ch in str(nonce or config['nonce']).upper() if ch.isalnum()) or config['nonce']
    payload_text = f'{PAYLOAD_VERSION}|{user_id_str}|{expires_token}|{access_type}|{effective_nonce}'
    private_key_pem = load_private_key_pem()
    der_signature = sign_payload_with_openssl(payload_text.encode('utf-8'), private_key_pem)
    raw_signature = der_to_raw_ecdsa_signature(der_signature)
    payload_token = b64url(payload_text.encode('utf-8'))
    signature_token = b64url(raw_signature)
    return f"{config['prefix']}.{payload_token}.{signature_token}"


if __name__ == '__main__':
    import argparse

    parser = argparse.ArgumentParser(description='Генерация ключа активации для Micro 2 Quiz')
    parser.add_argument('user_id', type=int, help='Telegram ID пользователя')
    parser.add_argument('--access', choices=['combo', 'micro', 'marketing'], default='combo', help='Тип доступа')
    parser.add_argument('--days', type=int, default=DEFAULT_VALIDITY_DAYS, help='Срок действия в днях')
    parser.add_argument('--nonce', default=None, help='Дополнительная метка')
    args = parser.parse_args()

    expires_token = get_expiry_date_token(args.days)
    key = generate_activation_key(args.user_id, access_type=args.access, expires_token=expires_token, nonce=args.nonce)
    print(key)
    print(f"Доступ: {ACCESS_CONFIG[args.access]['label']}")
    print(f'Действует до: {expires_token}')
