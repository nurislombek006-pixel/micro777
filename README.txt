Micro 2 Quiz — инструменты активации

1) Установите в Termux:
   pkg install python openssl-tool
   pip install requests

2) Для генерации одного ключа:
   python generate_micro_key.py 123456789 --access combo
   python generate_micro_key.py 123456789 --access micro
   python generate_micro_key.py 123456789 --access marketing

3) Для массовой рассылки ключей:
   - вставьте 3 токена в send_micro_keys.py
   - положите рядом premium_users.json или premium_users.txt
   - запустите: python send_micro_keys.py

4) Форматы доступа:
   - combo      -> оба раздела
   - micro      -> только микроэкономика 2
   - marketing  -> только маркетинг

5) Ключи Micro отличаются от Money:
   - отдельный публичный/приватный ключ
   - новые префиксы токенов: MXC1 / MXM1 / MXK1
   - новый формат payload: micro-v2
   - отдельное локальное хранилище активации в браузере

6) Для массовой рассылки можно задавать access прямо в users-файле, например:
   [{"user_id":123456789,"access":"combo"}, {"user_id":987654321,"access":"marketing"}]
