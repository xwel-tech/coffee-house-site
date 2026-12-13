# Установка: pip install "qrcode[pil]"
# Запуск: python make_qr.py https://ваш-опубликованный-сайт.ru
import sys
import qrcode
if len(sys.argv) != 2:
    raise SystemExit("Укажите URL опубликованного сайта.")
img = qrcode.make(sys.argv[1])
img.save("qr-code.png")
print("Создан файл qr-code.png")
